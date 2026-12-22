-- Banco de dados de produtos do Controle de Cargas (Teixeira)
-- Fonte da base consultada na importação do Planejamento Produtivo:
-- o app lê o CÓDIGO da linha e consulta SELECT nome FROM produtos WHERE codigo = ?
-- Produto sem código conhecido fica com codigo NULL e continua casando pelo nome.
-- Alias (confirmado pelo Brenno em 2026-12-22): as 4 entradas sem peso são o
-- mesmo produto físico das entradas com código/peso; produtos_alias liga o
-- nome antigo ao código canônico sem apagar a entrada do catálogo.
-- Cobertura: 62 de 68 entradas com código ligado (58 diretos + 4 alias).
-- Gerado a partir do catálogo do app; não editar à mão sem atualizar o app.js.
CREATE TABLE IF NOT EXISTS produtos (
  codigo TEXT PRIMARY KEY,
  nome   TEXT NOT NULL,
  grupo  TEXT NOT NULL,
  ordem  INTEGER NOT NULL
);
DELETE FROM produtos;
INSERT INTO produtos (codigo, nome, grupo, ordem) VALUES
  ('990004', 'Q. R. TRAD TEIXEIRA 10X100G T', 'ralados', 1),
  ('990005', 'Q. R. TRAD TEIXEIRA 100X100G T', 'ralados', 2),
  ('990006', 'Q. R. TRAD TEIXEIRA 100X100G S', 'ralados', 3),
  ('990022', 'Q. R. TRAD TEIXEIRA 25X40G T', 'ralados', 4),
  ('990023', 'Q. R. TRAD TEIXEIRA 250X40G T', 'ralados', 5),
  ('990024', 'Q. R. TRAD TEIXEIRA 250X40G S', 'ralados', 6),
  ('990025', 'Q. R. TRAD TEIXEIRA 10X100G T P80G L100G', 'ralados', 7),
  ('990026', 'Q.R. TRAD TEIXEIRA 100X100G T P80G L100G', 'ralados', 8),
  ('990027', 'Q.R. TRAD TEIXEIRA 100X100G S P80G L100G', 'ralados', 9),
  ('990019', 'Q. R. TRAD. TEIXEIRA SACHET 125X8G S', 'ralados', 10),
  ('990021', 'Q. R. TRAD. TEIXEIRA 12X10X8G (PACK)', 'ralados', 11),
  ('990010', 'Q. R. GRANEL FINO INDUSTRIAL TEIX 25KG', 'ralados', 12),
  ('990007', 'Q. R. GRANEL FINO TEIXEIRA 10X1KG', 'ralados', 13),
  ('991020', 'Q. R. PREMIUM TEIXEIRA 25X40G T', 'ralados', 14),
  ('991021', 'Q. R. PREMIUM TEIXEIRA 250X40G T', 'ralados', 15),
  ('991022', 'Q. R. PREMIUM TEIXEIRA 250X40G S', 'ralados', 16),
  ('991002', 'Q. R. PREM TEIXEIRA SACHET 100X10G CX', 'ralados', 17),
  ('991101', 'Q. R. PREM POTE TEIXEIRA 15X100G', 'ralados', 18),
  ('991102', 'Q. R. PREM POTE TEIXEIRA 60X100G', 'ralados', 19),
  ('991017', 'Q. R. GROSSO TEIXEIRA 25X40G T', 'ralados', 20),
  ('991018', 'Q. R. GROSSO TEIXEIRA 250X40G T', 'ralados', 21),
  ('991019', 'Q. R. GROSSO TEIXEIRA 250X40G S', 'ralados', 22),
  ('991023', 'Q. R. GROSSO MERCADAO 25X40G', 'ralados', 23),
  ('990058', 'Q. R. MESTRE CUCA 25X40G T', 'ralados', 24),
  ('990059', 'Q. R. MESTRE CUCA 250X40G T', 'ralados', 25),
  ('990060', 'Q. R. MESTRE CUCA 250X40G S', 'ralados', 26),
  ('991300', 'Q.R. BX TEOR GORDURA TEIXEIRA 25X40G T', 'ralados', 27),
  ('991301', 'Q.R. BX TEOR GORDURA TEIXEIRA 250X40G T', 'ralados', 28),
  ('991302', 'Q.R. BX TEOR GORDURA TEIXEIRA 250X40G S', 'ralados', 29),
  ('992000', 'PETISCO DE QUEIJO TEIXEIRA 40G', 'embalados', 30),
  ('994010', 'MANTEIGA TEIXEIRA 24X200G C/ SAL', 'manteigas', 31),
  ('994009', 'MANTEIGA TEIXEIRA 12X500G C/ SAL', 'manteigas', 32),
  ('994017', 'MANTEIGA BLOCO TEIXEIRA 5KG C/ SAL', 'manteigas', 33),
  ('996004', 'MANTEIGA TABLETE TEIXEIRA 24X200G C/ SAL', 'manteigas', 34),
  ('994020', 'MANTEIGA TEIXEIRA S/ SAL 24X200G PT', 'manteigas', 35),
  ('994019', 'MANTEIGA TEIXEIRA S/ SAL 12X500G PT', 'manteigas', 36),
  (NULL, 'MANTEIGA BLOCO TEIXEIRA 10KG C/ SAL', 'manteigas', 37),
  ('994018', 'MANTEIGA BLOCO TEIXEIRA 5KG S/ SAL', 'manteigas', 38),
  ('996005', 'MANTEIGA TABLETE TEIXEIRA 24X200G S/ SAL', 'manteigas', 39),
  ('994027', 'MANTEIGA CREMOSA TEIXEIRA 24X200G C/ SAL', 'manteigas', 40),
  ('994026', 'MANTEIGA CREMOSA TEIXEIRA 12X500G C/ SAL', 'manteigas', 41),
  ('994023', 'MANTEMIX MESTRE CUCA 24X200G C/ SAL', 'manteigas', 42),
  (NULL, 'MANTEIGA BLOCO TEIXEIRA 10KG S/ SAL', 'manteigas', 43),
  ('994024', 'MANTEMIX MESTRE CUCA 12X500G C/ SAL', 'manteigas', 44),
  ('995000', 'MANTEIGA ZERO/L. TEIXEIRA 24X200G C/ SAL', 'manteigas', 45),
  ('991601', 'QUEIJO MINAS 24 PÇ', 'embalados', 46),
  ('991600', 'QUEIJO MINAS 12 PÇ', 'embalados', 47),
  ('991403', 'Q PARMESAO FORMA 5KG TEIXEIRA', 'embalados', 48),
  ('991414', 'Q MONTANHES FORMA 5KG TEIXEIRA', 'embalados', 49),
  ('991415', 'Q MONTANHES CUNHA 350G TEIXEIRA', 'embalados', 50),
  ('990061', 'Q MONTANHES FORMA 5KG MESTRE CUCA', 'embalados', 51),
  ('990062', 'Q MONTANHES CUNHA 350G MESTRE CUCA', 'embalados', 52),
  (NULL, 'Q. PARMESÃO FORMA TEIXEIRA', 'embalados', 53),
  ('991701', 'Q PROOSDIJ FORMA 5KG RESERVA', 'embalados', 54),
  (NULL, 'Q. PARMESÃO CUNHA TEIXEIRA', 'embalados', 55),
  ('991703', 'Q PARMESAO FORMA 5KG RESERVA', 'embalados', 56),
  (NULL, 'Q. MONTANHES FORMA TEIXEIRA', 'embalados', 57),
  ('991801', 'RICOTA FRESCA 400G TEIXEIRA - (CX C/28 UNID)', 'embalados', 58),
  (NULL, 'Q. MONTANHES CUNHA TEIXEIRA', 'embalados', 59),
  ('991802', 'RICOTA FRESCA 400G TEIXEIRA - (CX C/12 UNID)', 'embalados', 60),
  (NULL, 'Q. TROPICAL FORMA MESTRE CUCA', 'embalados', 61),
  ('991700', 'Q PROOSDIJ CUNHA 180G RESERVA', 'embalados', 62),
  (NULL, 'Q. TROPICAL CUNHA MESTRE CUCA', 'embalados', 63),
  ('991413', 'Q PARMESAO CUNHA 180G TEIXEIRA', 'embalados', 64),
  (NULL, 'Q. PARMESÃO PREMIUM FORMA TEIXEIRA', 'embalados', 65),
  ('991702', 'Q PARMESAO CUNHA 180G RESERVA', 'embalados', 66),
  (NULL, 'Q. PARMESÃO PREMIUM CUNHA TEIXEIRA', 'embalados', 67),
  ('991900', 'Q COALHO ESPETO 7X300G TEIXEIRA', 'embalados', 68);

CREATE TABLE IF NOT EXISTS produtos_alias (
  nome_alias    TEXT PRIMARY KEY,
  codigo        TEXT NOT NULL,
  nome_canonico TEXT NOT NULL
);
DELETE FROM produtos_alias;
INSERT INTO produtos_alias (nome_alias, codigo, nome_canonico) VALUES
  ('Q. PARMESÃO FORMA TEIXEIRA', '991403', 'Q PARMESAO FORMA 5KG TEIXEIRA'),
  ('Q. PARMESÃO CUNHA TEIXEIRA', '991413', 'Q PARMESAO CUNHA 180G TEIXEIRA'),
  ('Q. MONTANHES FORMA TEIXEIRA', '991414', 'Q MONTANHES FORMA 5KG TEIXEIRA'),
  ('Q. MONTANHES CUNHA TEIXEIRA', '991415', 'Q MONTANHES CUNHA 350G TEIXEIRA');
