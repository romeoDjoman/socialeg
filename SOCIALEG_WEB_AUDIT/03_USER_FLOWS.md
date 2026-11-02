# 🔄 03_USER_FLOWS.md
## Audit des Parcours Utilisateurs Complets — Socialeg Mobile vers Web

**Date de réalisation :** 2 Novembre 2026  
**Objectif :** Modéliser précisément la cinématique des parcours utilisateurs, les embranchements conditionnels, les données échangées et les mécanismes de gestion d'erreur.

---

### Parcours 1 : Onboarding, Inscription & Typage Métier

Ce parcours illustre le cycle de vie initial d'un nouvel utilisateur découvrant l'application.

```mermaid
flowchart TD
    Start([Lancement de l'application]) --> CheckSplash{Splash Screen 2s}
    CheckSplash --> CheckAuth{Token JWT présent ?}
    
    CheckAuth -- Oui --> MainHub[Tableau de bord - MainTabScreen]
    CheckAuth -- Non --> CheckOnboarding{Onboarding déjà vu ?}
    
    CheckOnboarding -- Non --> OnboardingFlow[Carrousel Onboarding 3 slides]
    OnboardingFlow --> CompleteOnboarding[Bouton Commencer]
    CompleteOnboarding --> AuthChoice
    
    CheckOnboarding -- Oui --> AuthChoice[Écran d'Authentification]
    
    AuthChoice --> LoginView[Vue Connexion]
    AuthChoice --> RegisterView[Vue Inscription]
    
    RegisterView --> SelectProfile[Sélection du Profil Métier]
    SelectProfile --> ProfileIndividual["Particulier / Salarié"]
    SelectProfile --> ProfileStudent["Étudiant en Droit (Université, Promo)"]
    SelectProfile --> ProfileLawyer["Avocat / Magistrat (Toque, Barreau)"]
    SelectProfile --> ProfileCompany["Entreprise / DRH (Raison Sociale, CC)"]
    
    ProfileIndividual --> FillCredentials[Saisie Identifiants + Téléphone CI +225]
    ProfileStudent --> FillCredentials
    ProfileLawyer --> FillCredentials
    ProfileCompany --> FillCredentials
    
    FillCredentials --> AcceptTerms{Acceptation CGU & Données}
    AcceptTerms -- Refus --> ShowTermsError[Message de validation obligatoire]
    AcceptTerms -- Accord --> SubmitRegister[Appel API POST /auth/local/register]
    
    SubmitRegister --> RegisterSuccess{Succès API ?}
    RegisterSuccess -- Échec (ex: 400 Email existant) --> ShowRegisterError[Affichage de l'alerte d'erreur]
    RegisterSuccess -- Succès 200 --> SaveTokens[Enregistrement Token JWT & Profil]
    SaveTokens --> MainHub
```

---

### Parcours 2 : Consultation & Navigation Interactive dans un Texte Officiel

Ce parcours détaille la lecture d'un texte juridique long (ex: Code du Travail) avec défilement synchronisé, recherche interne et personnalisation d'affichage.

```mermaid
flowchart TD
    Hub[Accueil ou Onglet Textes Officiels] --> SelectDomain[Sélection du Domaine : Droit du Travail]
    SelectDomain --> DomainScreen[Écran du Domaine - Filtrage par Type]
    DomainScreen --> FilterType{Filtre Type de texte}
    FilterType -->|Code| CodeList[Liste des Codes]
    FilterType -->|Loi| LoiList[Liste des Lois]
    FilterType -->|Décret| DecretList[Liste des Décrets]
    FilterType -->|Convention| ConvList[Liste des Conventions]
    
    CodeList --> SelectDoc[Clic sur Code du Travail Ivoirien]
    SelectDoc --> LoadReader[InteractiveDocumentReaderScreen]
    
    LoadReader --> FetchStructure[GET /api/legal-documents/id?populate=nodes.articles]
    FetchStructure --> RenderReader[Affichage Texte + Sommaire Interactif]
    
    RenderReader --> UserAction{Action de lecture}
    
    UserAction -->|Clic Sommaire| JumpSection[ItemScrollController.scrollTo index]
    JumpSection --> RenderReader
    
    UserAction -->|Recherche intra-document| TypeQuery[Saisie mot-clé : préavis]
    TypeQuery --> HighlightMatches[Mise en surbrillance des occurrences]
    HighlightMatches --> NavMatches[Boutons Suivant / Précédent]
    NavMatches --> RenderReader
    
    UserAction -->|Réglages Lecture| OpenSettingsSheet[ReaderSettingsSheet]
    OpenSettingsSheet --> ChangeFontSize[Slider taille police 12-24pt]
    OpenSettingsSheet --> ChangeTheme[Bascule Clair / Sépia / Sombre]
    ChangeTheme --> RenderReader
    
    UserAction -->|Enregistrer Article| BookmarkArticle[Clic Icône Signet]
    BookmarkArticle --> SaveBox[Ajout dans Ma Box - Sync Cloud]
    SaveBox --> RenderReader
    
    UserAction -->|Exporter PDF| GeneratePdf[Appel PdfService.generateAndShareDocument]
    GeneratePdf --> ShareSheet[Ouverture Feuille de Partage / Impression]
```

---

### Parcours 3 : Recherche Globale et Rebond Multi-Entités

Ce parcours modélise le moteur de recherche universelle permettant de trouver instantanément des articles, jurisprudences et modèles.

```mermaid
flowchart TD
    TopBar[App Bar - Icône Loupe Recherche] --> OpenSearch[GlobalSearchScreen]
    OpenSearch --> InputQuery[Saisie utilisateur ex: licenciement faute lourde]
    
    InputQuery --> DebounceWait{Pause de frappe 500ms ?}
    DebounceWait -- Frappe continue --> InputQuery
    DebounceWait -- Prêt --> TriggerParallelSearch[Envoi requêtes parallèles HTTP]
    
    TriggerParallelSearch --> ReqArticles[GET /legal-articles]
    TriggerParallelSearch --> ReqDocs[GET /legal-documents]
    TriggerParallelSearch --> ReqNews[GET /news]
    TriggerParallelSearch --> ReqAnalyses[GET /analyses]
    TriggerParallelSearch --> ReqTools[GET /resources]
    
    ReqArticles --> AggregateResults[Fusion et Typage SearchResultItem]
    ReqDocs --> AggregateResults
    ReqNews --> AggregateResults
    ReqAnalyses --> AggregateResults
    ReqTools --> AggregateResults
    
    AggregateResults --> DisplayResults[Liste fédérée avec surlignage des mots-clés]
    
    DisplayResults --> UserFilterChoice{Filtrage par type ?}
    UserFilterChoice -- Tout --> ShowAll[Toutes les entités affichées]
    UserFilterChoice -- Articles --> FilterArticlesOnly[Articles de loi uniquement]
    UserFilterChoice -- Outils --> FilterToolsOnly[Simulateurs et modèles uniquement]
    
    ShowAll --> SelectItem[Clic sur un résultat]
    FilterArticlesOnly --> SelectItem
    FilterToolsOnly --> SelectItem
    
    SelectItem --> TargetRouting{Type du résultat sélectionné}
    TargetRouting -- Article --> OpenReaderDirect[Lecteur de Document avec saut à l'article exact]
    TargetRouting -- Document --> OpenReaderFull[Lecteur de Document complet]
    TargetRouting -- Actualité --> OpenNewsDetail[Détail de l'actualité]
    TargetRouting -- Analyse --> OpenAnalysisReader[Lecteur de doctrine et expert]
    TargetRouting -- Outil --> OpenToolDetail[Fiche de l'outil et téléchargement]
```

---

### Parcours 4 : Simulateur RH — Calcul du Solde de Tout Compte (STC)

Ce parcours modélise l'enchaînement de calculs conformes au droit ivoirien pour la rupture d'un contrat de travail.

```mermaid
flowchart TD
    ToolsTab[Onglet Pratique - Simulateurs] --> SelectSim[Simulateur Solde de Tout Compte STC]
    SelectSim --> Step1[Étape 1 : Situation Professionnelle]
    
    Step1 --> InputStep1[Contexte rupture : Licenciement, Démission, Retraite]
    InputStep1 --> SelectCategory[Catégorie : Ouvrier, Employé, Agent de Maîtrise, Cadre]
    SelectCategory --> InputDates[Date d'embauche et Date de fin de contrat]
    InputDates --> ValidateStep1{Dates cohérentes ?}
    ValidateStep1 -- Non --> ShowDateError[Message : Date de fin antérieure à l'embauche]
    ValidateStep1 -- Oui --> Step2[Étape 2 : Salaire de Référence]
    
    Step2 --> InputSalary[Saisie du salaire de base + primes régulières]
    InputSalary --> CalcAverage[Calcul de la moyenne mensuelle des 12 derniers mois]
    CalcAverage --> Step3[Étape 3 : Préavis de Rupture - Décret 96-201]
    
    Step3 --> PreavisChoice{Le préavis a-t-il été exécuté ?}
    PreavisChoice -- Oui (Travaillé) --> PreavisZero[Indemnité de préavis = 0 FCFA]
    PreavisChoice -- Non (Non exécuté) --> CalcPreavis[Calcul de l'indemnité compensatrice de préavis selon l'ancienneté]
    
    PreavisZero --> Step4[Étape 4 : Indemnités de Licenciement & Congés]
    CalcPreavis --> Step4
    
    Step4 --> CalcIndemnite[Application du barème Décret 96-200 : 30%, 35%, 40%]
    CalcIndemnite --> CalcConges[Calcul des congés payés acquis non consommés : 2.2j/mois]
    CalcConges --> CalcGratification[Calcul du prorata de gratification annuelle : 75%]
    CalcGratification --> Step5[Étape 5 : Synthèse & Validation des Droits]
    
    Step5 --> DisplaySynthesis[Tableau récapitulatif détaillé poste par poste]
    DisplaySynthesis --> ExportReport[Bouton Télécharger le Rapport Officiel PDF]
    ExportReport --> PdfServiceOutput[Génération du reçu pour solde de tout compte conforme]
```

---

### Parcours 5 : Verrouillage Paywall & Souscription d'Abonnement

Ce parcours décrit l'interception d'un utilisateur non abonné tentant d'accéder à une ressource protégée, et la finalisation du paiement via Mobile Money ou Carte Bancaire.

```mermaid
flowchart TD
    UserAction[Tentative d'ouverture : Fiche contrat ou analyse avancée] --> CheckAccess{Utilisateur abonné ?}
    CheckAccess -- Oui (isSubscribed = true) --> OpenResource[Accès immédiat à la ressource]
    
    CheckAccess -- Non --> TriggerPaywall[Affichage du composant PremiumPaywall]
    TriggerPaywall --> ViewPlans[Écran SubscriptionScreen - 3 Formules]
    
    ViewPlans --> ChoosePlan{Choix de la formule}
    ChoosePlan --> PlanStarter["Starter : 5 000 FCFA / mois"]
    ChoosePlan --> PlanPro["Professionnel : 15 000 FCFA / trimestre"]
    ChoosePlan --> PlanBusiness["Business : 50 000 FCFA / an"]
    
    PlanStarter --> PaymentSelector[Composant PaymentMethodSelector]
    PlanPro --> PaymentSelector
    PlanBusiness --> PaymentSelector
    
    PaymentSelector --> SelectMethod{Choix du mode de paiement}
    
    SelectMethod -->|Mobile Money| MobileMoneyFlow[Orange Money, MTN MoMo, Wave, Moov]
    MobileMoneyFlow --> InputPhone[Saisie du numéro de téléphone de paiement]
    InputPhone --> InitiateCinetPay[POST /api/payments/initiate CinetPay]
    InitiateCinetPay --> PushUSSD[Envoi du prompt USSD sur le téléphone du client]
    PushUSSD --> WaitClientValidation{Validation du code PIN par le client}
    
    WaitClientValidation -- Échec / Annulation --> ShowPaymentFailed[Message : Paiement annulé ou solde insuffisant]
    WaitClientValidation -- Succès USSD --> VerifyBackend[POST /api/subscriptions/verify-payment]
    
    SelectMethod -->|Carte Bancaire| StripeFlow[Paiement Carte VISA / Mastercard]
    StripeFlow --> InitiateStripe[POST /api/subscriptions/subscribe Stripe]
    InitiateStripe --> OpenPaymentSheet[Stripe.instance.presentPaymentSheet]
    OpenPaymentSheet --> StripeResult{Résultat de transaction Stripe}
    StripeResult -- Échec --> ShowPaymentFailed
    StripeResult -- Succès --> VerifyBackend
    
    VerifyBackend --> UpdateUserStatus[Mise à jour subscriptionStatus = active]
    UpdateUserStatus --> ShowSuccessDialog[PaymentSuccessDialog avec détails du reçu]
    ShowSuccessDialog --> UnlockResource[Déverrouillage immédiat de la ressource demandée]
```

