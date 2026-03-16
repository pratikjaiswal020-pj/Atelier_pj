import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { supabase } from './supabaseClient';

async function testSupabase() {
  const { data, error } = await supabase.from('organizations').select('*');
  console.log('Supabase test organizations:', { data, error });
}

testSupabase();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
