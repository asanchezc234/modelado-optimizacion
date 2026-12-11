// Ayudantes de Bloque Neón (Brightspace) para los agentes de Modelado en Optimización.
// Se pegan UNA vez en la pestaña de bloqueneon.uniandes.edu.co (javascript_tool del navegador
// integrado de la app de Claude), con la sesión del equipo ya iniciada. No guardan claves.
// Todas las escrituras usan el token anti-CSRF que la propia página deja en localStorage.

// MODO ENSAYO: con window.ENSAYO = true ninguna función escribe en Bloque Neón; cada escritura que
// se habría hecho queda anotada en window.ENSAYO_LOG para el informe. Se usa para probar un agente
// (o la cuenta del curso) sin ningún riesgo. Actívalo ANTES de cualquier otra llamada.
window.ENSAYO = window.ENSAYO || false; window.ENSAYO_LOG = window.ENSAYO_LOG || [];
window.enEnsayo = (que) => { if (!window.ENSAYO) return false; window.ENSAYO_LOG.push(que); return true; };

window.api = async (m, u, b) => {
  if (m !== 'GET' && enEnsayo(`${m} ${u}`)) return {status: 0, ensayo: true, body: null};
  const r = await fetch(u, {method: m, headers: {'Content-Type': 'application/json',
    'X-Csrf-Token': localStorage['XSRF.Token']}, body: b ? JSON.stringify(b) : undefined});
  const t = await r.text(); let j; try { j = JSON.parse(t) } catch (e) { j = t }
  return {status: r.status, body: j};
};
window.LE = '/d2l/api/le/1.75', window.LE_NEW = '/d2l/api/le/1.100', window.LP = '/d2l/api/lp/1.30';

// Quién soy: debe ser la cuenta del equipo. Si no lo es, DETENERSE.
window.whoami = async () => (await api('GET', `${LP}/users/whoami`)).body;

// Secciones del semestre: magistrales <sem>_IIND2501 y trabajo asistido <sem>_IIND2501T_<n>
window.secciones = async (sem) => {
  let out = [], bm = '';
  do {
    const r = (await api('GET', `${LP}/enrollments/myenrollments/?orgUnitTypeId=3${bm ? '&bookmark=' + bm : ''}`)).body;
    out = out.concat(r.Items.map(i => ({ou: i.OrgUnit.Id, code: i.OrgUnit.Code, name: i.OrgUnit.Name})));
    bm = r.PagingInfo.HasMoreItems ? r.PagingInfo.Bookmark : '';
  } while (bm);
  return out.filter(s => s.code && s.code.startsWith(sem.replace('-', '') + '_IIND2501'));
};

window.buzones = async (ou) => (await api('GET', `${LE}/${ou}/dropbox/folders/`)).body;
window.entregas = async (ou, folderId) => (await api('GET', `${LE}/${ou}/dropbox/folders/${folderId}/submissions/`)).body;
window.clase = async (ou) => (await api('GET', `${LE}/${ou}/classlist/`)).body;

// Descarga un archivo de una entrega y lo devuelve en base64 (para pasarlo al contenedor).
window.archivoB64 = async (ou, folderId, subId, fileId) => {
  const r = await fetch(`${LE}/${ou}/dropbox/folders/${folderId}/submissions/${subId}/files/${fileId}`);
  const buf = new Uint8Array(await r.arrayBuffer()); let s = '';
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return {ok: r.ok, type: r.headers.get('content-type'), bytes: buf.length, b64: btoa(s)};
};
// Para archivos grandes, leer el base64 por partes: archivoB64(...).b64.slice(i, i+60000)

// SHA-256 de un texto (para verificar que lo que llegó al navegador es idéntico a lo del contenedor)
window.sha = async (txt) => [...new Uint8Array(await crypto.subtle.digest('SHA-256',
  new TextEncoder().encode(txt)))].map(b => b.toString(16).padStart(2, '0')).join('');
window.b64aBlob = (b64, type) => new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], {type});

// ---------- Calificaciones (siempre ocultas) ----------
window.items = async (ou) => (await api('GET', `${LE}/${ou}/grades/`)).body;
// Crea un ítem numérico OCULTO y fuera del cálculo final (para borradores de IA).
window.crearItemOculto = async (ou, nombre, max, categoriaId = 0) => {
  if (/[,\/"*<>+=|%]/.test(nombre)) throw 'Nombre con caracteres no permitidos';
  return api('POST', `${LE}/${ou}/grades/`, {Name: nombre, ShortName: '', GradeType: 'Numeric', CategoryId: categoriaId,
    Description: {Content: 'Borrador del agente. Oculto hasta que el asistente lo revise.', Type: 'Text'},
    MaxPoints: max, CanExceedMaxPoints: false, IsBonus: false, ExcludeFromFinalGradeCalculation: true,
    GradeSchemeId: null, IsHidden: true, AssociatedTool: null});
};
// Escribe la nota de UN estudiante, solo si el ítem sigue oculto y el estudiante no tiene nota.
window.ponerNota = async (ou, itemId, userId, puntos, htmlPublico, textoPrivado) => {
  if (enEnsayo(`nota ${puntos} en ítem ${itemId} para ${userId}`)) return {ok: true, ensayo: true};
  const it = (await api('GET', `${LE}/${ou}/grades/${itemId}`)).body;
  if (!it.IsHidden) return {ok: false, motivo: 'El ítem está VISIBLE: no se escribe (crear "<Actividad> (borrador IA)")'};
  const prev = (await api('GET', `${LE}/${ou}/grades/${itemId}/values/${userId}`));
  if (prev.status === 200 && prev.body && prev.body.PointsNumerator != null)
    return {ok: false, motivo: 'Ya tiene nota: no se sobrescribe', actual: prev.body.PointsNumerator};
  const r = await api('PUT', `${LE}/${ou}/grades/${itemId}/values/${userId}`, {GradeObjectType: 1, PointsNumerator: puntos,
    Comments: {Content: htmlPublico, Type: 'Html'}, PrivateComments: {Content: textoPrivado || '', Type: 'Text'}});
  const chk = (await api('GET', `${LE}/${ou}/grades/${itemId}/values/${userId}`)).body;
  return {ok: r.status === 200 && chk.PointsNumerator === puntos, status: r.status, guardado: chk.PointsNumerator};
};

// ---------- Archivos del curso (imágenes para cuestionarios) ----------
window.bnUpload = async (ou, code, blob, name) => {
  if (enEnsayo(`subir archivo ${name} a ${ou}`)) return `/content/enforced/${ou}-${code}/${name}`;
  const k = localStorage['XSRF.Token'];
  const r = await fetch(`/d2l/api/lp/1.50/${ou}/managefiles/file/upload`, {method: 'POST', headers: {'X-Csrf-Token': k,
    'X-Upload-Content-Type': blob.type, 'X-Upload-Content-Length': String(blob.size), 'X-Upload-File-Name': name}});
  const key = r.url.split('/d2l/upload/')[1];
  await fetch('/d2l/upload/' + key, {method: 'POST', headers: {'X-Csrf-Token': k, 'Content-Type': blob.type,
    'Content-Range': `bytes 0-${blob.size - 1}/${blob.size}`}, body: blob});
  const fd = new FormData(); fd.append('fileKey', key); fd.append('relativePath', '');
  const s = await fetch(`/d2l/api/lp/1.50/${ou}/managefiles/file/save?overwriteFile=true`, {method: 'POST', headers: {'X-Csrf-Token': k}, body: fd});
  return s.ok ? `/content/enforced/${ou}-${code}/${name}` : null;
};

// ---------- Cuestionarios (siempre inactivos y con acceso especial) ----------
window.token = async () => (await (await fetch('/d2l/lp/auth/oauth2/token', {method: 'POST', headers: {
  'X-Csrf-Token': localStorage['XSRF.Token'], 'Content-Type': 'application/x-www-form-urlencoded'}, body: 'scope=*:*:*'})).json()).access_token;

window.crearCuestionario = async (ou, nombre, descripcionHtml, puntos) => api('POST', `${LE_NEW}/${ou}/quizzes/`, {
  Name: nombre, IsActive: false, SortOrder: 0, AutoExportToGrades: null, GradeItemId: null, IsAutoSetGraded: false,
  Instructions: {Text: {Content: descripcionHtml, Type: 'Html'}, IsDisplayed: true},
  Description: {Text: {Content: descripcionHtml, Type: 'Html'}, IsDisplayed: true},
  Header: {Text: {Content: '', Type: 'Html'}, IsDisplayed: false}, Footer: {Text: {Content: '', Type: 'Html'}, IsDisplayed: false},
  StartDate: null, EndDate: null, DueDate: null, DisplayInCalendar: false,
  AttemptsAllowed: {IsUnlimited: false, NumberOfAttemptsAllowed: 1}, LateSubmissionInfo: {LateSubmissionOption: 0, LateLimitMinutes: null},
  SubmissionTimeLimit: {IsEnforced: false, ShowClock: false, TimeLimitValue: 0}, SubmissionGracePeriod: null,
  Password: null, AllowHints: false, DisableRightClick: false, DisablePagerAndAlerts: false, NotificationEmail: null,
  CalcTypeId: 1, RestrictIPAddressRange: null, CategoryId: null, PreventMovingBackwards: false, Shuffle: false,
  AllowOnlyUsersWithSpecialAccess: true, IsRetakeIncorrectOnly: false, PagingTypeId: 0, IsSynchronous: false,
  DeductionPercentage: null, HideQuestionPoints: false, IsSingleSession: false, AnnotationToolsEnabled: false});
// (Si el POST da "JSON Binding Error", comparar el cuerpo con GET de un cuestionario existente y copiar sus campos.)

window.accesoEspecial = async (ou, quizId, userId) => api('PUT', `${LE_NEW}/${ou}/quizzes/${quizId}/specialaccess/${userId}`,
  {StartDate: null, EndDate: null, DueDate: null, AttemptsAllowed: {IsUnlimited: false, NumberOfAttemptsAllowed: 1}, TimeLimit: null});

window.importCsv = async (ou, quizId, csv, name) => {
  if (enEnsayo(`importar ${name} en cuestionario ${quizId}`)) return {ok: true, ensayo: true};
  const H = {Authorization: 'Bearer ' + await token()};
  const act = j => Object.fromEntries((j.actions || []).map(a => [a.name, a.href]));
  const init = await (await fetch(`/d2l/api/le/iq/${ou}/collection/2/${quizId}/parent/0/tool/50000/init`, {headers: H})).json();
  const fd = new FormData(); fd.append('file', new Blob([csv], {type: 'text/csv'}), name);
  const up = await (await fetch(act(init).uploadFile + '?fileName=' + encodeURIComponent(name), {method: 'POST', headers: H, body: fd})).json();
  const a1 = act(up);
  const im = await (await fetch(a1.importFile + '?fileId=' + encodeURIComponent(up.properties.fileinfo.fileId) + '&progressId=' + up.properties.progressId, {method: 'POST', headers: H})).json();
  const r = im.properties.importresults;
  if (!r.questionsImported || r.manifestError || r.unimportedContent) return {ok: false, r};
  const a2 = act(im); const rev = await (await fetch(a2.reviewImportFile, {headers: H})).json();
  const c = await fetch(act(rev).confirmImportFile || a2.confirmImportFile, {method: 'POST', headers: H});
  return {ok: c.ok, imported: r.questionsImported};
};
// Verificación final: sigue inactivo y con acceso especial
window.verificarCuestionario = async (ou, quizId) => {
  const q = (await api('GET', `${LE_NEW}/${ou}/quizzes/${quizId}`)).body;
  const sa = (await api('GET', `${LE_NEW}/${ou}/quizzes/${quizId}/specialaccess/`)).body;
  return {inactivo: q.IsActive === false, soloAcceso: q.AllowOnlyUsersWithSpecialAccess === true,
    conAcceso: (sa.Objects || sa.Items || sa).map?.(x => x.UserId)};
};

// ---------- Buzón: devolver retroalimentación con un PDF adjunto (probado 2026-12-10) ----------
// Crea un buzón individual OCULTO (para pruebas). DropboxType 2 = individual (1 es de grupos).
window.crearBuzonOculto = async (ou, nombre, instruccionesHtml) => api('POST', `${LE}/${ou}/dropbox/folders/`, {
  CategoryId: null, Name: nombre, CustomInstructions: {Content: instruccionesHtml, Type: 'Html'}, Availability: null,
  GroupTypeId: null, DueDate: null, DisplayInCalendar: false, NotificationEmail: null, IsHidden: true,
  Assessment: {ScoreDenominator: null, Rubrics: []}, DropboxType: 2, SubmissionType: 0, CompletionType: 0,
  GradeItemId: null, AllowOnlyUsersWithSpecialAccess: true});
// Adjunta el PDF y escribe el comentario. Con publicar=false queda como BORRADOR; con publicar=true
// (IsGraded:true) se publica: SOLO para el buzón «Preparciales» (decisión del equipo, 2026-12-10).
// La publicación por API aún no se ha visto en una corrida real: verificarla la primera noche. OJO: el comentario va como {Text, Html};
// con {Content, Type} Bloque Neón responde 200 pero lo deja vacío.
window.devolverPDF = async (ou, folderId, userId, pdfBlob, nombreArchivo, html, texto, puntaje = null, publicar = false) => {
  if (enEnsayo(`devolver ${nombreArchivo} a ${userId} en buzón ${folderId}${publicar ? ' (publicado)' : ''}`)) return {ok: true, ensayo: true};
  const k = localStorage['XSRF.Token'], base = `${LE}/${ou}/dropbox/folders/${folderId}/feedback/user/${userId}`;
  const r = await fetch(base + '/upload', {method: 'POST', headers: {'X-Csrf-Token': k, 'X-Upload-Content-Type': 'application/pdf',
    'X-Upload-Content-Length': String(pdfBlob.size), 'X-Upload-File-Name': nombreArchivo}});
  const key = r.url.split('/d2l/upload/')[1];
  await fetch('/d2l/upload/' + key, {method: 'POST', headers: {'X-Csrf-Token': k, 'Content-Type': 'application/pdf',
    'Content-Range': `bytes 0-${pdfBlob.size - 1}/${pdfBlob.size}`}, body: pdfBlob});
  const fd = new FormData(); fd.append('fileKey', key); fd.append('fileName', nombreArchivo);
  const a = await fetch(base + '/attach', {method: 'POST', headers: {'X-Csrf-Token': k}, body: fd});
  const p = await api('POST', base, {Score: puntaje, Feedback: {Text: texto, Html: html}, RubricAssessments: [], IsGraded: publicar, GradedSymbol: null});
  const g = (await api('GET', base)).body;
  return {ok: a.ok && p.status === 200 && g.Files.some(f => f.FileName === nombreArchivo) && !!g.Feedback?.Html,
    publicado: g.IsGraded === true, archivos: g.Files.map(f => f.FileName)};
};
