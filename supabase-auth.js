(() => {
  const $=id=>document.getElementById(id), gate=$('authGate'), shell=$('businessShell');
  const client=window.supabase?.createClient(window.WGP_SUPABASE_URL,window.WGP_SUPABASE_ANON_KEY);
  if(!client){$('authMessage').textContent='Impossible de charger Supabase. Vérifiez votre connexion Internet.';return;}
  window.WGP_SUPABASE=client;
  let mode='login';
  function setMode(next){mode=next;const signup=mode==='signup';$('authTitle').textContent=signup?'Créer votre compte professionnel':'Connexion à votre espace';$('authSubmit').textContent=signup?'Créer mon compte':'Se connecter';$('authNameWrap').hidden=!signup;$('authCompanyName').required=signup;$('showSignup').hidden=signup;$('showLogin').hidden=!signup;$('authMessage').textContent='';}
  $('showSignup').addEventListener('click',()=>setMode('signup'));$('showLogin').addEventListener('click',()=>setMode('login'));
  $('forgotPassword').addEventListener('click',async()=>{const email=$('authEmail').value.trim();if(!email){$('authMessage').textContent='Saisissez d’abord votre adresse e-mail.';return;}const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});$('authMessage').textContent=error?error.message:'Un lien de réinitialisation a été envoyé si cette adresse possède un compte.';});
  $('authForm').addEventListener('submit',async e=>{e.preventDefault();const email=$('authEmail').value.trim(),password=$('authPassword').value;$('authSubmit').disabled=true;$('authMessage').textContent='Veuillez patienter…';try{let result;if(mode==='signup'){result=await client.auth.signUp({email,password,options:{data:{company_name:$('authCompanyName').value.trim()}}});if(!result.error && !result.data.session){$('authMessage').textContent='Compte créé. Consultez votre boîte e-mail pour confirmer votre adresse, puis revenez vous connecter.';return;}}else result=await client.auth.signInWithPassword({email,password});if(result.error)throw result.error;$('authMessage').textContent='Connexion réussie.';}catch(err){$('authMessage').textContent=err.message||'Une erreur est survenue.';}finally{$('authSubmit').disabled=false;}});
  $('logoutButton').addEventListener('click',async()=>{await client.auth.signOut();location.reload();});
  let appLoaded=false;
  client.auth.onAuthStateChange((_event,session)=>{if(session){gate.hidden=true;shell.hidden=false;if(!appLoaded){appLoaded=true;const script=document.createElement('script');script.src='business.js';document.body.appendChild(script);}}else{gate.hidden=false;shell.hidden=true;}});
  client.auth.getSession().then(({data})=>{if(data.session){gate.hidden=true;shell.hidden=false;if(!appLoaded){appLoaded=true;const script=document.createElement('script');script.src='business.js';document.body.appendChild(script);}}else setMode('login');});
})();
