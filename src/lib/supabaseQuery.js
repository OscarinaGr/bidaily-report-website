import supabase from "./supabaseClient";
import errorStringing from "../utils/errorUtils";

export function query(table) {
  const builder = supabase.from(table);

  return {
    select: (columns = "*") => {
      const q = builder
        .select(columns)
        .is("deleted_at", null);

      return wrap(q);
    },
    insert: (data) => wrap(builder.insert(data)),
    update: (data) => wrap(builder.update(data)),
    delete: () => wrap(builder.delete()),
  };
}

function wrap(q) {
  return {
    eq: (col, val) => wrap(q.eq(col, val)),
    in: (col, values) => wrap(q.in(col, values)),
    is: (col, val) => wrap(q.is(col, val)),
    order: (col, opt) => wrap(q.order(col, opt)),
    limit: (n) => wrap(q.limit(n)),
    select: (columns = "*") => wrap(q.select(columns)),
    single: () => q.single(),
    maybeSingle: () => q.maybeSingle(),
    then: (res, rej) => q.then(res, rej),
    neq: (col, val) => wrap(q.neq(col, val)),
    or: (filters) => wrap(q.or(filters)),
    contains: (col, val) => wrap(q.contains(col, val)),
    ilike: (col, val) => wrap(q.ilike(col, val)),
  };
}

// safer wrapper
export async function safe(promise) {
  const { data, error } = await promise;
  if (error) {
    errorStringing(error);
    throw error;
  }
  return data;
}