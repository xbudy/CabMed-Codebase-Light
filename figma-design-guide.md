# CabMed - Guide de Design Figma

## 🎨 Palette de Couleurs

### Couleurs Principales
- **Primary** : `#1A4F8A` (Bleu médical)
- **Secondary** : `#2E9B8F` (Vert santé)
- **Accent** : `#F5A623` (Orange attention)
- **Success** : `#27AE60` (Vert succès)
- **Warning** : `#F39C12` (Orange warning)
- **Error** : `#E74C3C` (Rouge erreur)

### Couleurs Neutres
- **Background** : `#F4F6F9` (Gris très clair)
- **Surface** : `#FFFFFF` (Blanc)
- **Text Primary** : `#1C2B3A` (Gris foncé)
- **Text Secondary** : `#6B7C93` (Gris moyen)
- **Border** : `rgba(28, 43, 58, 0.12)` (Gris transparent)

## 📐 Typographie

### Hiérarchie
- **H1** : 30px, Semi-bold, Text Primary
- **H2** : 24px, Semi-bold, Text Primary  
- **H3** : 20px, Medium, Text Primary
- **Body** : 16px, Normal, Text Primary
- **Caption** : 14px, Normal, Text Secondary

## 🧩 Composants Principaux

### 1. Card
- **Background** : White
- **Border** : 1px solid Border
- **Border Radius** : 8px
- **Padding** : 24px
- **Shadow** : Subtle (0 2px 8px rgba(0,0,0,0.08))

### 2. Button
#### Primary
- **Background** : Primary (#1A4F8A)
- **Text** : White
- **Border Radius** : 6px
- **Padding** : 12px 16px
- **Hover** : Opacity 90%

#### Secondary  
- **Background** : Secondary (#2E9B8F)
- **Text** : White
- **Mêmes dimensions**

#### Ghost
- **Background** : Transparent
- **Text** : Primary
- **Hover** : Primary/10

### 3. Input
- **Background** : White
- **Border** : 1px solid Border
- **Border Radius** : 6px
- **Padding** : 12px
- **Focus** : Border Primary, Ring Primary

### 4. Sidebar
- **Width** : 240px
- **Background** : White
- **Border Right** : 1px solid Border
- **Logo** : Gradient Primary → Secondary

## 📱 Layout Structure

### Desktop (1024px+)
```
┌─────────────────────────────────────────┐
│ Navigation Header (60px)                │
├─────────┬───────────────────────────────┤
│         │                               │
│ Sidebar │ Main Content                  │
│ 240px   │ (flex-1)                      │
│         │                               │
│         │                               │
└─────────┴───────────────────────────────┘
```

### Mobile (<768px)
```
┌─────────────────────────────────┐
│ Navigation Header (60px)        │
├─────────────────────────────────┤
│                                 │
│ Main Content                    │
│                                 │
│                                 │
└─────────────────────────────────┘
```

## 🎯 Pages à Designer

### 1. Login Page
- Background gradient : Primary → Secondary
- Card centrée (max-width: 520px)
- Logo + titre
- Formulaire connexion
- Comptes démo

### 2. Dashboard
- Welcome section
- 4 Stat Cards
- Tableau rendez-vous du jour
- Liste activités récentes

### 3. Patients
- Header + bouton "Ajouter"
- Barre recherche + filtres
- Tableau patients avec avatars
- Modal ajout/modification

### 4. Rendez-vous
- Header + bouton "Nouveau RDV"
- Filtres (date, statut)
- Tableau RDV avec badges statut
- Modal création avec médecin, motif

### 5. Ordonnances
- Header + bouton "Nouvelle ordonnance"
- Tableau avec médicaments
- Modal avec formulaire médicaments
- Visualisation détaillée

### 6. Paiements
- Header + bouton "Enregistrer paiement"
- Statistiques (en attente, payés)
- Tableau historique
- Modal enregistrement

## 🔍 Icônes Recommandées

Utiliser la librairie Lucide Icons :
- Medical : Stethoscope, Heart, Activity
- Users : Users, User, UserCog
- Actions : Plus, Edit, Trash2, Eye
- Navigation : LayoutDashboard, Calendar, FolderOpen
- Status : CheckCircle, AlertCircle, Clock

## 📋 Checklist Figma

- [ ] Créer les styles de couleurs
- [ ] Définir les typographies  
- [ ] Créer les composants réutilisables
- [ ] Designer toutes les pages
- [ ] Créer les états (hover, focus, disabled)
- [ ] Ajouter les responsive breakpoints
- [ ] Créer les micro-interactions
- [ ] Exporter les assets si nécessaire

## 🚀 Workflow

1. **Setup** : Créer fichier Figma, importer couleurs
2. **Components** : Créer boutons, inputs, cards
3. **Pages** : Designer chaque écran
4. **Prototype** : Lier les pages pour le flux
5. **Handoff** : Préparer pour les développeurs

## 💡 Conseils

- Utiliser les Auto Layout pour le responsive
- Créer des variants pour les états des composants
- Maintenir une grille de 8px
- Tester l'accessibilité (contraste, taille)
- Documenter les décisions de design
