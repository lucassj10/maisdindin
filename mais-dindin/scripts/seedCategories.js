/**
 * Script de seed para popular /categorias no Firestore.
 * 
 * ANTES DE RODAR:
 * 1. Baixe a chave de serviço do Firebase Console:
 *    Firebase Console > Configurações do Projeto > Contas de serviço > Gerar nova chave privada
 * 2. Salve como serviceAccountKey.json nesta pasta (scripts/)
 * 3. Instale as dependências: yarn add -D firebase-admin
 * 4. Execute: node scripts/seedCategories.js
 *
 * ⚠️ Nunca comite o serviceAccountKey.json no Git!
 */

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const categorias = [
  // ── Saídas ─────────────────────────────────────────────────────
  { id: 'alimentacao',     nome: 'Alimentação',           icone: '🍽️',  cor: '#FF6B6B', tipo: 'saida'   },
  { id: 'transporte',      nome: 'Transporte',            icone: '🚌',  cor: '#FFA94D', tipo: 'saida'   },
  { id: 'moradia',         nome: 'Moradia',               icone: '🏠',  cor: '#74C0FC', tipo: 'saida'   },
  { id: 'saude',           nome: 'Saúde',                 icone: '💊',  cor: '#63E6BE', tipo: 'saida'   },
  { id: 'lazer',           nome: 'Lazer',                 icone: '🎮',  cor: '#DA77F2', tipo: 'saida'   },
  { id: 'roupas',          nome: 'Roupas e Acessórios',   icone: '👗',  cor: '#F783AC', tipo: 'saida'   },
  { id: 'educacao',        nome: 'Educação',              icone: '📚',  cor: '#4DABF7', tipo: 'saida'   },
  { id: 'assinaturas',     nome: 'Assinaturas',           icone: '📱',  cor: '#9775FA', tipo: 'saida'   },
  { id: 'pets',            nome: 'Pets',                  icone: '🐾',  cor: '#FF922B', tipo: 'saida'   },
  { id: 'beleza',          nome: 'Beleza e Cuidados',     icone: '💅',  cor: '#FF6B9D', tipo: 'saida'   },
  { id: 'viagem',          nome: 'Viagem',                icone: '✈️',  cor: '#20C997', tipo: 'saida'   },

  // ── Entradas ───────────────────────────────────────────────────
  { id: 'salario',         nome: 'Salário',               icone: '💼',  cor: '#51CF66', tipo: 'entrada' },
  { id: 'freelance',       nome: 'Freelas',               icone: '💻',  cor: '#94D82D', tipo: 'entrada' },
  { id: 'investimentos',   nome: 'Investimentos',         icone: '📈',  cor: '#F59F00', tipo: 'entrada' },
  { id: 'presente',        nome: 'Presente',              icone: '🎁',  cor: '#FF8CC8', tipo: 'entrada' },

  // ── Ambos ──────────────────────────────────────────────────────
  { id: 'outros',          nome: 'Outros',                icone: '📦',  cor: '#868E96', tipo: 'ambos'   },
];

async function seed() {
  const batch = db.batch();

  categorias.forEach((cat) => {
    const ref = db.collection('categorias').doc(cat.id);
    batch.set(ref, { ...cat, isCustom: false });
  });

  await batch.commit();
  console.log(`✅ ${categorias.length} categorias inseridas com sucesso!`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Erro ao fazer seed:', err);
  process.exit(1);
});
