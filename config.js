// Replace these two values with your Project URL and Publishable/Anon Key from Supabase
const SUPABASE_URL = "https://yjdpbxcuyzdfgaajamjv.supabase.co";
const SUPABASE_KEY = "sb_publishable__wQDCVFS2HIXLFHJ92sIQQ_c8-zCQv4";

// Initialize the Supabase client used by all pages
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
