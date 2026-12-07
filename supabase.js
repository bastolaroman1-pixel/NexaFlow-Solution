
const SUPABASE_URL = "https://xwttnmcegbsgqonltbal.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_v1hicaJ2fY-xr3yN-IWkTA_41rlc3Y3";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("NexaFlow connected to Supabase!");
