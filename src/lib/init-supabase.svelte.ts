import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ovdwuemkwxnzujxjzsza.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92ZHd1ZW1rd3huenVqeGp6c3phIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NjcxNjExMiwiZXhwIjoyMTEyMjkyMTEyfQ.TgCIztqM3W5_JuhPNdvELtfoSYA9zCzw6aspXAGpcMM";

export const supabase = createClient(supabaseUrl, supabaseKey);