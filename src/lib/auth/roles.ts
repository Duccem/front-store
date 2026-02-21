import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";
const statement = {
  ...defaultStatements,
} as const;
export const ac = createAccessControl(statement);

const admin = ac.newRole({
  ...adminAc.statements,
});

const maintainer = ac.newRole({
  ...admin.statements,
});

const support = ac.newRole({
  user: [],
  session: [],
});

const client = ac.newRole({
  user: [],
  session: [],
});

export const roles = {
  admin,
  maintainer,
  support,
  client,
};

