import { strict as assert } from "node:assert";
import { createRequire } from "node:module";
const require = createRequire(
  new URL("../apps/api/package.json", import.meta.url),
);
const { Pool } = require("pg");
const url = new URL(
  process.env.TEST_DATABASE_URL ||
    "postgres://labtrack:labtrack_local@127.0.0.1:54329/labtrack_test",
);
if (
  !["localhost", "127.0.0.1"].includes(url.hostname) ||
  url.pathname !== "/labtrack_test"
) {
  throw new Error(
    "Usa solamente una base local labtrack_test; nunca producción.",
  );
}
const base = process.env.TEST_API_BASE || "http://localhost:13001";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname)) {
  throw new Error("API de pruebas local requerida.");
}
const pool = new Pool({ connectionString: url.href });
const users = [];
const equipment = [];
const stamp = Date.now();
async function call(path, method = "GET", token, body) {
  const response = await fetch(base + "/api" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: response.status, body: await response.json() };
}
async function account(label, role) {
  const email = `test-${stamp}-${label}@example.com`;
  const password = `Demo-${stamp}-Password!`;
  const registered = await call("/auth/register", "POST", null, {
    name: label,
    email,
    password,
  });
  assert.equal(registered.status, 200);
  const id = registered.body.data.id;
  users.push(id);
  if (role === "manager") {
    await pool.query("UPDATE users SET role = 'manager' WHERE id = $1", [id]);
  }
  const logged = await call("/auth/login", "POST", null, { email, password });
  assert.equal(logged.status, 200);
  return { id, token: logged.body.data.accessToken };
}
async function item(manager) {
  const res = await call("/equipment", "POST", manager.token, {
    name: `Demo ${String(stamp).slice(-6)}`,
    description: "Registro temporal de integración",
  });
  assert.equal(res.status, 200);
  equipment.push(res.body.data.id);
  return res.body.data.id;
}
async function loan(student, equipmentId) {
  const res = await call("/loans", "POST", student.token, {
    user_id: Number(student.id),
    equipment_id: Number(equipmentId),
  });
  assert.equal(res.status, 200);
  return res.body.data.id;
}
try {
  const manager = await account("manager", "manager");
  const a = await account("alumno-a", "student");
  const b = await account("alumno-b", "student");
  const id = await item(manager);
  const x = await loan(a, id);
  const y = await loan(b, id);
  // Comprueba los identificadores BIGINT con la respuesta real de PostgreSQL.
  const ownLoan = await call(`/loans/${x}`, "GET", a.token);
  assert.equal(ownLoan.status, 200);
  assert.equal(Number(ownLoan.body.data.user_id), Number(a.id));
  assert.equal((await call(`/loans/${x}`, "GET", b.token)).status, 403);
  for (const invalidId of [
    "abc",
    "-1",
    "0",
    "1.5",
    "1e0",
    "0x1",
    "9007199254740992",
  ]) {
    for (const action of ["read", "approve", "reject", "return"]) {
      const response = await call(
        `/loans/${invalidId}${action === "read" ? "" : `/${action}`}`,
        action === "read" ? "GET" : "PATCH",
        manager.token,
        action === "return" ? { return_condition: "Buen estado" } : undefined,
      );
      assert.equal(response.status, 400, `${action}: ${invalidId}`);
    }
  }
  assert.equal(
    (
      await call("/loans", "POST", a.token, {
        user_id: Number(a.id),
        equipment_id: Number(id),
      })
    ).status,
    409,
  );
  assert.equal(
    (await call(`/loans/${x}/approve`, "PATCH", a.token)).status,
    403,
  );
  const approvals = await Promise.all(
    [x, y].map((n) => call(`/loans/${n}/approve`, "PATCH", manager.token)),
  );
  assert.deepEqual(approvals.map((r) => r.status).sort(), [200, 409]);
  const active = approvals[0].status === 200 ? x : y;
  const rows = await pool.query(
    "SELECT * FROM loans WHERE equipment_id = $1 AND status = 'approved'",
    [id],
  );
  assert.equal(rows.rowCount, 1);
  assert.equal(
    (await call(`/loans/${active}/return`, "PATCH", manager.token, {})).status,
    400,
  );
  // Provoca un fallo real al liberar el equipo para comprobar el rollback.
  await pool.query(
    `CREATE OR REPLACE FUNCTION integration_fail_release() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.id = ${Number(id)} AND NEW.status = 'available' THEN RAISE EXCEPTION 'integration failure'; END IF; RETURN NEW; END $$`,
  );
  await pool.query(
    "CREATE TRIGGER integration_fail_release BEFORE UPDATE ON equipment FOR EACH ROW EXECUTE FUNCTION integration_fail_release()",
  );
  assert.equal(
    (
      await call(`/loans/${active}/return`, "PATCH", manager.token, {
        return_condition: "Buen estado",
      })
    ).status,
    500,
  );
  assert.equal(
    (await pool.query("SELECT status FROM loans WHERE id = $1", [active]))
      .rows[0].status,
    "approved",
  );
  assert.equal(
    (await pool.query("SELECT status FROM equipment WHERE id = $1", [id]))
      .rows[0].status,
    "unavailable",
  );
  await pool.query("DROP TRIGGER integration_fail_release ON equipment");
  const returned = await call(
    `/loans/${active}/return`,
    "PATCH",
    manager.token,
    { return_condition: "Buen estado, completo" },
  );
  assert.equal(returned.status, 200);
  assert.ok(returned.body.data.returned_at);
  assert.equal(returned.body.data.return_condition, "Buen estado, completo");
  assert.equal(
    (
      await call(`/loans/${active}/return`, "PATCH", manager.token, {
        return_condition: "Buen estado",
      })
    ).status,
    409,
  );
  assert.equal(
    (await pool.query("SELECT status FROM equipment WHERE id = $1", [id]))
      .rows[0].status,
    "available",
  );
  for (let i = 0; i < 6; i++) {
    const eq = await item(manager);
    const n = await loan(a, eq);
    const actions = i % 2 ? ["reject", "approve"] : ["approve", "reject"];
    const responses = await Promise.all(
      actions.map((action) =>
        call(`/loans/${n}/${action}`, "PATCH", manager.token),
      ),
    );
    assert.equal(responses.filter((r) => r.status === 200).length, 1);
    const state = (
      await pool.query("SELECT status FROM loans WHERE id = $1", [n])
    ).rows[0].status;
    const availability = (
      await pool.query("SELECT status FROM equipment WHERE id = $1", [eq])
    ).rows[0].status;
    assert.equal(
      availability,
      state === "approved" ? "unavailable" : "available",
    );
  }
  const mine = await call("/loans/myloans", "GET", a.token);
  assert.equal(mine.status, 200);
  assert.ok(mine.body.data.every((r) => Number(r.user_id) === Number(a.id)));
  console.log(
    "PASS: PostgreSQL real: persistencia, permisos, doble aprobación, decisiones concurrentes, rollback y devolución.",
  );
} finally {
  await pool.query(
    "DROP TRIGGER IF EXISTS integration_fail_release ON equipment",
  );
  await pool.query("DROP FUNCTION IF EXISTS integration_fail_release()");
  await pool.query("DELETE FROM loans WHERE equipment_id = ANY($1::bigint[])", [
    equipment,
  ]);
  await pool.query("DELETE FROM equipment WHERE id = ANY($1::bigint[])", [
    equipment,
  ]);
  await pool.query("DELETE FROM users WHERE id = ANY($1::bigint[])", [users]);
  await pool.end();
}
