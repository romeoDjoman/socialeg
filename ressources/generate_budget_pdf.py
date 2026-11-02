#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Générateur de PDF officiel : Budget Prévisionnel Informatique Épuré (Année 1) - Socialeg
Mise à jour suite aux retours de Romy :
- Suppression de : 6. API & Services Tiers (Veille juridique, SMS/OTP)
- Suppression de : 5. E-mails Professionnels (Suite d'entreprise) -> Inclus gratuitement avec l'hébergeur
- Maintenance technique assurée par Romy (0 FCFA)
- Focalisation sur les stricts coûts incompressibles :
  1. Serveurs & Base de données (production active 24h/24)
  2. Compte Apple Developer (iOS)
  3. Compte Google Play Console (Android)
  4. Noms de domaine & SSL
- Mise en page parfaite sur 1 page unique, extrêmement aérée et claire.
"""

import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

# Couleurs officielles Socialeg
COLOR_PRIMARY = colors.Color(0.058824, 0.239216, 0.180392)    # #0f3d2e Vert Sombre
COLOR_SECONDARY = colors.Color(0.545098, 0.352941, 0.168627)  # #8b5a2b Cuivre / Camel
COLOR_TEXT = colors.Color(0.117647, 0.160784, 0.137255)       # #1e2923 Texte Corps
COLOR_MUTED = colors.Color(0.431373, 0.494118, 0.466667)      # #6e7e77 Gris
COLOR_BORDER = colors.Color(0.823529, 0.894118, 0.85098)      # #d2e4d9 Bordure
COLOR_BORDER_LIGHT = colors.Color(0.886275, 0.909804, 0.894118)# #e2e8e4
COLOR_BG_LIGHT = colors.Color(0.956863, 0.972549, 0.960784)    # #f4f8f5 Fond vert-gris
COLOR_CARD_BG = colors.Color(0.972549, 0.980392, 0.980392)     # #f8fafa Fond cartes
COLOR_GREEN_BG = colors.Color(0.88, 0.95, 0.90)               # Fond vert économie

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica-Oblique", 8)
        self.setFillColor(COLOR_MUTED)
        
        footer_text = "Socialeg — Budget Prévisionnel Informatique Incompressible (Année 1) • Document Interne"
        page_str = f"Page {self._pageNumber} / {page_count}"
        
        self.setStrokeColor(COLOR_BORDER_LIGHT)
        self.setLineWidth(0.5)
        self.line(40, 34, 572, 34)
        
        self.drawString(40, 24, footer_text)
        self.drawRightString(572, 24, page_str)
        self.restoreState()


def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=26,
        bottomMargin=22
    )

    styles = getSampleStyleSheet()

    style_title = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=19,
        leading=22,
        textColor=COLOR_PRIMARY
    )
    
    style_subtitle = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=13,
        textColor=COLOR_SECONDARY
    )

    style_section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=COLOR_PRIMARY,
        spaceBefore=7,
        spaceAfter=3
    )

    style_table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11.5,
        textColor=COLOR_PRIMARY,
        alignment=0
    )

    style_table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=11.5,
        textColor=COLOR_TEXT
    )

    style_table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11.5,
        textColor=COLOR_TEXT
    )

    style_card_title = ParagraphStyle(
        'CardTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=COLOR_TEXT
    )

    style_card_body = ParagraphStyle(
        'CardBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=COLOR_TEXT
    )

    style_bullet_item = ParagraphStyle(
        'BulletItem',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=COLOR_TEXT
    )

    story = []

    # 1. En-tête principal officiel
    story.append(Paragraph("■■ <b>SOCIALEG</b> — Coûts Prévisionnels Informatiques (Année 1)", style_title))
    story.append(Spacer(1, 3))
    story.append(Paragraph("Budget Incompressible : Hébergement Cloud 24h/24, Licences Stores & Noms de Domaine", style_subtitle))
    story.append(Spacer(1, 3))
    
    story.append(HRFlowable(width="100%", thickness=2, color=COLOR_PRIMARY, spaceBefore=0, spaceAfter=10))

    # 2. Section 1 : Tableau Récapitulatif Budgétaire Strict
    story.append(Paragraph("■ Synthèse des Coûts Incompressibles (Année 1)", style_section_heading))

    summary_data = [
        [Paragraph("<b>Poste de dépenses</b>", style_table_header),
         Paragraph("<b>Fréquence de paiement</b>", style_table_header),
         Paragraph("<b>Coût en Euros (€)</b>", style_table_header),
         Paragraph("<b>Total Année 1 (FCFA)*</b>", style_table_header)],
        
        [Paragraph("<b>1. Hébergement Serveur API & BDD Managée (24h/24)</b>", style_table_cell_bold),
         Paragraph("Mensuel (~25 € à 45 € / mois)", style_table_cell),
         Paragraph("300 € à 540 € / an", style_table_cell),
         Paragraph("<b>197 000 à 355 000 FCFA</b>", style_table_cell)],

        [Paragraph("<b>2. Compte Développeur Apple (App Store iOS)</b>", style_table_cell_bold),
         Paragraph("Annuel récurrent", style_table_cell),
         Paragraph("~92 € (99 USD) / an", style_table_cell),
         Paragraph("<b>~60 000 FCFA</b>", style_table_cell)],

        [Paragraph("<b>3. Compte Développeur Google Play (Android)</b>", style_table_cell_bold),
         Paragraph("Frais unique (à vie)", style_table_cell),
         Paragraph("~23 € (25 USD)", style_table_cell),
         Paragraph("<b>~15 000 FCFA</b>", style_table_cell)],

        [Paragraph("<b>4. Noms de domaine (.ci / .com), SSL & E-mails</b>", style_table_cell_bold),
         Paragraph("Annuel • E-mails & SSL Inclus", style_table_cell),
         Paragraph("~35 € à 50 € / an", style_table_cell),
         Paragraph("<b>~23 000 à 33 000 FCFA</b>", style_table_cell)],

        [Paragraph("<b>5. Maintenance Technique & Développements</b>", style_table_cell_bold),
         Paragraph("<b>Géré en interne (Romy)</b>", style_table_cell_bold),
         Paragraph("<b>0 € (Économie interne)</b>", style_table_cell_bold),
         Paragraph("<b>0 FCFA (Pris en charge)</b>", style_table_cell_bold)],

        [Paragraph("<b>TOTAL BUDGET INFORMATIQUE (ANNÉE 1)</b>", style_table_header),
         Paragraph("<b>Investissement annuel net</b>", style_table_header),
         Paragraph("<b>~450 € à 705 €</b>", style_table_header),
         Paragraph("<b>~295 000 à 463 000 FCFA</b>", style_table_header)]
    ]

    t_summary = Table(summary_data, colWidths=[205, 125, 95, 107])
    t_summary.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), COLOR_BG_LIGHT),
        ('TEXTCOLOR', (0, 0), (-1, -1), COLOR_TEXT),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 0.5, COLOR_BORDER),
        ('LINEBELOW', (0, 0), (-1, 0), 1.2, COLOR_PRIMARY),
        ('BACKGROUND', (0, 5), (-1, 5), COLOR_GREEN_BG), # Ligne économie maintenance
        ('BACKGROUND', (0, -1), (-1, -1), colors.HexColor('#e8f2ec')),
        ('LINEABOVE', (0, -1), (-1, -1), 1.2, COLOR_PRIMARY),
    ]))
    story.append(t_summary)
    
    story.append(Spacer(1, 3))
    story.append(Paragraph("<font size='7.5' color='#6e7e77'>* Taux officiel de parité fixe : 1 € = 655,957 FCFA. E-mails professionnels et certificats SSL inclus avec l'hébergement de domaine.</font>", styles['Normal']))
    story.append(Spacer(1, 3))

    # 3. Section 2 : Explication détaillée des 4 postes stricts
    story.append(Paragraph("■ Détail des Postes Incompressibles", style_section_heading))

    cards_data = [
        ("1. Hébergement Serveurs Cloud & BDD Managée (Facturation mensuelle)",
         "• <b>Objectif :</b> Disposer d'un serveur dédié 24h/24 sans mise en veille automatique (sur Render Pro, DigitalOcean ou Hetzner), garantissant un affichage instantané des textes et un usage fluide de l'application mobile et du portail web.<br/>"
         "• <b>API Backend & BDD PostgreSQL :</b> <b>~25 € à 45 € / mois</b> prélevés au fur et à mesure, incluant les sauvegardes quotidiennes chiffrées.<br/>"
         "• <b>Frontend Web & CDN (Firebase / Cloudflare) :</b> Inclus dans les quotas gratuits (0 €)."),

        ("2. Licences Développeurs Stores Mobiles (Publication iOS & Android)",
         "• <b>Google Play Store (Android) :</b> <b>25 USD (~23 € ou 15 000 FCFA)</b> payés <b>une seule fois à vie</b> lors de la création du compte développeur.<br/>"
         "• <b>Apple App Store (iOS) :</b> <b>99 USD (~92 € ou 60 000 FCFA) / an</b>, abonnement annuel récurrent obligatoire imposé par Apple pour diffuser l'application sur iPhone et iPad."),

        ("3. Noms de Domaine, Certificats SSL & Boîtes E-mails",
         "• <b>Noms de domaine (ex: socialeg.ci / socialeg.com) :</b> Achat et renouvellement <b>annuel</b> (~35 € à 50 € / an selon l'extension).<br/>"
         "• <b>Certificats SSL & E-mails d'entreprise :</b> <b>0 € de surcoût</b>. Les boîtes e-mails professionnelles (contact@socialeg.ci) et les certificats sécurisés HTTPS sont directement inclus avec l'offre hébergeur."),

        ("4. Maintenance Technique, Mises à Jour & Déploiements (Prise en charge interne)",
         "• <b>Économie directe pour le projet :</b> La maintenance corrective, le suivi des serveurs, les mises à jour réglementaires et de sécurité, ainsi que les déploiements sur les stores sont <b>intégralement réalisés en interne par Romy</b>.<br/>"
         "• <b>Économie réalisée :</b> Évite un contrat d'infogérance externe généralement facturé entre <b>400 000 et 800 000 FCFA / an</b>.")
    ]

    for title, desc in cards_data:
        cell_content = [
            Paragraph(f"<b>{title}</b>", style_card_title),
            Spacer(1, 2),
            Paragraph(desc, style_card_body)
        ]
        card_table = Table([[cell_content]], colWidths=[532])
        card_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), COLOR_CARD_BG),
            ('BOX', (0, 0), (-1, -1), 0.5, COLOR_BORDER_LIGHT),
            ('TOPPADDING', (0, 0), (-1, -1), 2.5),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
            ('LEFTPADDING', (0, 0), (-1, -1), 8),
            ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ]))
        story.append(card_table)
        story.append(Spacer(1, 2))

    # 4. Section 3 : Synthèse de Trésorerie
    story.append(Spacer(1, 2))
    story.append(Paragraph("■ Synthèse de Trésorerie pour le Démarrage", style_section_heading))

    bullet_data = [
        ("• <b>Budget Réel Année 1 très accessible :</b> Grâce à la prise en charge technique interne et à l'optimisation des services, le coût informatique total de Socialeg pour l'année complète se situe entre <b>~295 000 FCFA et 463 000 FCFA (soit ~450 € à 705 €)</b>."),
        ("• <b>Dépenses Immédiates au Lancement :</b> Seulement <b>~150 € (~98 000 FCFA)</b> pour ouvrir les deux comptes stores (Apple + Google) et réserver les noms de domaine. Le reste (serveurs) est étalé au mois le mois (~25 € à 45 € / mois)."),
        ("• <b>Passerelle Mobile Money (Wave, Orange, MTN) :</b> Aucun abonnement fixe ; uniquement une commission standard de 1,5% à 2,5% prélevée sur les abonnements effectivement encaissés."),
    ]

    for b in bullet_data:
        story.append(Paragraph(b, style_bullet_item))
        story.append(Spacer(1, 2))

    story.append(Spacer(1, 3))
    story.append(HRFlowable(width="100%", thickness=1, color=COLOR_SECONDARY, spaceBefore=2, spaceAfter=0))

    # Génération du document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF généré avec succès : {filename}")

if __name__ == "__main__":
    output_dir = "/Users/romy/Projects_workspace/02_Freelance_Workspace/socialeg/ressources"
    os.makedirs(output_dir, exist_ok=True)
    pdf_path = os.path.join(output_dir, "Socialeg_Budget_Previsionnel_Informatique_Annee1.pdf")
    build_pdf(pdf_path)
