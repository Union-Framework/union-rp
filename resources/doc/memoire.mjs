// Relie le code des modules à la mémoire Obsidian (« 5 - Mémoire/Code » du coffre).
//   node doc/memoire.mjs          compare, n'écrit rien
//   node doc/memoire.mjs ecrire   met les notes à jour
// Le script ne touche qu'au nombre de lignes, au lien vers le script et à la liste « S'appuie sur ».
// Les phrases, « Touche à » et tout ce qui est ajouté à la main restent tels quels. Il ne crée et ne supprime aucune note.
// UNION_COFFRE : autre emplacement du coffre.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const projet = path.resolve( path.dirname( fileURLToPath( import.meta.url ) ), '..' ).replaceAll( '\\', '/' );
const coffre = ( process.env.UNION_COFFRE ?? 'D:/down/sbox-addon-union-RP' ) + '/5 - Mémoire/Code/';
const ecrire = process.argv[2] === 'ecrire';

// Dossier du coffre -> dossier du projet.
const modules = {
	'Armes': 'union_sbox_weapons',
	'Banque': 'union-sbox-bank',
	'Inventaire': 'union-sbox-inventory/csx',
	'Médical': 'union_sbox_medical',
	'Métiers': 'union_sbox_job',
	'Papiers': 'union-sbox-papiers',
	'Police': 'union-sbox-police',
	"Roue d'outils": 'union-sbox-RTM',
};

function scripts( dossier, trouves = [] ) {
	for ( const x of fs.readdirSync( dossier, { withFileTypes: true } ) ) {
		if ( x.isDirectory() ) { if ( !x.name.startsWith( '.' ) && !['bin', 'obj', 'tests', 'Code', 'node_modules'].includes( x.name ) ) scripts( dossier + '/' + x.name, trouves ); }
		else if ( x.name.endsWith( '.csx' ) ) trouves.push( dossier + '/' + x.name );
	}
	return trouves;
}

// 1. Associer chaque note à son script, et signaler ce qui n'a pas de pendant.
const fiches = [], alertes = [];
for ( const [module, dossier] of Object.entries( modules ) ) {
	const libres = new Map( scripts( projet + '/' + dossier ).map( x => [path.basename( x ), x] ) );
	if ( fs.existsSync( coffre + module ) ) for ( const f of fs.readdirSync( coffre + module ).filter( x => x.endsWith( '.md' ) ) ) {
		const note = coffre + module + '/' + f, texte = fs.readFileSync( note, 'utf8' ).replaceAll( '\r\n', '\n' );
		const fichier = texte.match( /^fichier: (.+)$/m )?.[1].trim();
		if ( !fichier ) continue;
		if ( !libres.has( fichier ) ) { alertes.push( `${module} : la note « ${f} » cite ${fichier}, introuvable.` ); continue; }
		fiches.push( { nom: f.slice( 0, -3 ), note, texte, script: libres.get( fichier ), code: fs.readFileSync( libres.get( fichier ), 'utf8' ) } );
		libres.delete( fichier );
	}
	for ( const x of libres.keys() ) alertes.push( `${module} : ${x} n'a pas de note.` );
}

// 2. Qui définit quelle classe, et qui s'en sert.
const auteur = new Map();
for ( const x of fiches ) {
	x.nu = x.code.replace( /\/\/.*$/gm, '' ).replace( /\/\*[\s\S]*?\*\//g, '' );
	for ( const c of x.nu.matchAll( /\b(?:class|enum)\s+([A-Z]\w+)/g ) ) auteur.set( c[1], x );
}

const LISTE = /\*\*S'appuie sur\*\*\n\n(?:- \[\[[^\]]+\]\]\n?)+/, AUCUN = /Ne s'appuie sur aucun autre script Union\.\n?/, LIEN = /^\[Ouvrir le script\]\(.*\)$/m;
let changees = 0;
for ( const x of fiches ) {
	const liens = [...new Set( ( x.nu.match( /\b[A-Z]\w+\b/g ) ?? [] ).map( m => auteur.get( m ) ).filter( a => a && a !== x ).map( a => a.nom ) )].sort();
	const bloc = liens.length ? `**S'appuie sur**\n\n${liens.map( l => `- [[${l}]]` ).join( '\n' )}\n` : "Ne s'appuie sur aucun autre script Union.\n";
	const ouvrir = `[Ouvrir le script](vscode://file/${encodeURI( x.script )})`;
	let texte = x.texte.replace( /^lignes: .*$/m, () => 'lignes: ' + x.code.split( '\n' ).length );
	const ancien = LISTE.test( texte ) ? LISTE : AUCUN.test( texte ) ? AUCUN : null;
	if ( !ancien ) { alertes.push( `${x.nom} : pas de liste « S'appuie sur », note laissée.` ); continue; }
	texte = texte.replace( ancien, () => bloc );
	texte = LIEN.test( texte ) ? texte.replace( LIEN, () => ouvrir ) : texte.trimEnd() + '\n\n' + ouvrir + '\n';
	if ( texte === x.texte ) continue;
	changees++;
	const avant = [...x.texte.matchAll( /^- \[\[(.+?)\]\]$/gm )].map( m => m[1] );
	const plus = liens.filter( l => !avant.includes( l ) ), moins = avant.filter( l => !liens.includes( l ) );
	const l1 = x.texte.match( /^lignes: (.*)$/m )?.[1], l2 = texte.match( /^lignes: (.*)$/m )?.[1];
	console.log( `${x.nom} :${l1 === l2 ? '' : ` ${l1} -> ${l2} lignes`}${plus.length ? ` + ${plus.join( ', ' )}` : ''}${moins.length ? ` - ${moins.join( ', ' )}` : ''}${LIEN.test( x.texte ) ? '' : ' lien ajouté'}` );
	if ( ecrire ) fs.writeFileSync( x.note, texte );
}
for ( const a of alertes ) console.log( 'ATTENTION ' + a );
console.log( `${fiches.length} scripts reliés, ${changees} note(s) ${ecrire ? 'mise(s) à jour' : 'à mettre à jour'}.` );
