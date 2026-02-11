# 🚀 Système IoT Industriel - SUJET 8

Interface web de supervision pour convertisseur universel de capteurs vers RS-485 Modbus RTU

## 📋 Description du Projet

Ce projet présente une interface web complète pour le monitoring et le contrôle d'un système IoT industriel basé sur ESP32. L'interface permet de :

- Surveiller des débitmètres et capteurs en temps réel
- Contrôler la communication RS-485 Modbus RTU
- Gérer les paramètres du système
- Exécuter des commandes à distance

## 📁 Structure des Fichiers

```
projet-iot/
│
├── index.html          # Structure HTML principale
├── styles.css          # Styles et design de l'interface
├── script.js           # Logique JavaScript et interactions
└── README.md          # Ce fichier
```

## 🛠️ Installation dans VS Code

### Prérequis
- Visual Studio Code installé
- Extension "Live Server" (recommandée)

### Étapes d'installation

1. **Créer un nouveau dossier pour le projet**
   ```bash
   mkdir projet-iot
   cd projet-iot
   ```

2. **Copier les fichiers**
   - Copiez `index.html` dans le dossier
   - Copiez `styles.css` dans le dossier
   - Copiez `script.js` dans le dossier

3. **Ouvrir dans VS Code**
   ```bash
   code .
   ```

4. **Lancer l'application**
   - Méthode 1 : Clic droit sur `index.html` → "Open with Live Server"
   - Méthode 2 : Ouvrir directement `index.html` dans un navigateur

## 🔐 Identifiants de Connexion

- **Username:** `admin`
- **Password:** `admin123`

## 📱 Pages de l'Application

### Page 1 : Connexion 🔐
- Interface de login sécurisée
- Validation des identifiants
- Design industriel moderne

### Page 2 : Monitoring des Débitmètres 📊
- **Sélection d'étage** : Choix entre 4 étages
- **Mode ESP32** : Normal / Debug / Veille
- **6 Capteurs affichés** :
  - Débitmètre 1 (L/min)
  - Température 1 (°C)
  - Pression 1 (Bar)
  - Débit Eau (m³/h)
  - Débitmètre 2 (L/min)
  - Température 2 (°C)
- **Mise à jour en temps réel** : Rafraîchissement automatique toutes les 5 secondes
- **Horodatage** : Affichage de l'heure de la dernière mise à jour

### Page 3 : Commandes ⚙️
8 boutons de commande principaux :
- ▶️ **Démarrer Acquisition** : Lance la collecte de données
- ⏸️ **Pause Acquisition** : Met en pause temporairement
- ⏹️ **Arrêter Système** : Arrêt complet
- 🔄 **Réinitialiser ESP32** : Redémarrage du microcontrôleur
- 📡 **Test Connexion** : Vérification RS-485
- 💾 **Sauvegarder Config** : Enregistrement des paramètres
- 📊 **Générer Rapport** : Export des données
- 🔧 **Calibration** : Calibrage des capteurs

### Page 4 : Contrôles 🎛️

#### Configuration RS-485
- Activation/Désactivation Modbus RTU
- Réglage du Baudrate (9600-115200 bps)
- Adresse Modbus (1-247)
- Timeout de communication

#### Configuration Capteurs
- Auto-refresh ON/OFF
- Intervalle de rafraîchissement (1-60s)
- Type de capteur
- Unité de mesure

#### Alertes et Notifications
- Alertes sonores
- Notifications par email
- Seuils d'alerte (bas/haut)

#### Paramètres Système
- Mode Debug ESP32
- Choix Wi-Fi / UART / Les deux

## 🎨 Caractéristiques de Design

- ✨ **Design industriel moderne** avec grille animée en arrière-plan
- 🎨 **Palette de couleurs professionnelle** : Bleu (#0052CC) / Cyan (#00D9FF)
- 📱 **Interface responsive** : Compatible mobile, tablette et desktop
- ⚡ **Animations fluides** : Transitions et micro-interactions
- 🔄 **Mise à jour en temps réel** : Rafraîchissement automatique
- 💫 **Effets visuels** : Hover states et animations au survol

## ⌨️ Raccourcis Clavier

- `Ctrl + L` : Déconnexion
- `Ctrl + R` : Rafraîchir les capteurs manuellement

## 🔧 Personnalisation

### Modifier les identifiants
Dans `script.js`, ligne 5-6 :
```javascript
const config = {
    username: 'votre_username',
    password: 'votre_password',
    ...
}
```

### Ajouter des capteurs
Dans `script.js`, ligne 8-15 :
```javascript
sensors: [
    { id: 7, name: 'Nouveau Capteur', type: 'custom', unit: 'unit', max: 100 }
]
```

### Modifier l'intervalle de rafraîchissement
Dans `script.js`, ligne 16 :
```javascript
refreshInterval: 3000, // 3 secondes au lieu de 5
```

## 📡 Intégration avec ESP32

### Communication RS-485
Pour connecter l'interface à un vrai ESP32 :

1. **Modifier `fetchSensorData()` dans `script.js`** :
```javascript
async function fetchSensorData() {
    const response = await fetch('http://votre-esp32-ip/api/sensors');
    const data = await response.json();
    return data;
}
```

2. **Modifier `sendCommand()` dans `script.js`** :
```javascript
async function sendCommand(command) {
    const response = await fetch('http://votre-esp32-ip/api/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command })
    });
    return response.json();
}
```

### Format de données ESP32
L'ESP32 devrait renvoyer des données au format :
```json
[
    { "id": 1, "value": 45.2, "unit": "L/min" },
    { "id": 2, "value": 23.5, "unit": "°C" }
]
```

## 🐛 Dépannage

### L'interface ne s'affiche pas
- Vérifiez que les 3 fichiers sont dans le même dossier
- Vérifiez la console du navigateur (F12) pour les erreurs

### Les capteurs ne se mettent pas à jour
- Vérifiez que l'auto-refresh est activé (Page Contrôles)
- Vérifiez la console pour les erreurs de communication

### Les styles ne s'appliquent pas
- Vérifiez que `styles.css` est bien lié dans `index.html`
- Videz le cache du navigateur (Ctrl + Shift + R)

## 📚 Technologies Utilisées

- HTML5
- CSS3 (Variables CSS, Grid, Flexbox, Animations)
- JavaScript ES6+ (Async/Await, Classes, Modules)
- Google Fonts (Rajdhani, Courier Prime)

## 🚀 Évolutions Futures

- [ ] Connexion à une vraie API ESP32
- [ ] Graphiques de tendance en temps réel
- [ ] Export de données en CSV/Excel
- [ ] Notifications push
- [ ] Mode sombre/clair
- [ ] Multilingue (FR/EN)
- [ ] Authentification avec base de données
- [ ] Historique des événements
- [ ] Alertes personnalisables

## 👨‍💻 Développement

Pour modifier le projet :

1. Ouvrez les fichiers dans VS Code
2. Faites vos modifications
3. Sauvegardez (Ctrl + S)
4. Rechargez la page dans le navigateur

## 📄 Licence

Projet éducatif - Libre d'utilisation

---

Développé pour le **SUJET 8** - Système IoT Industriel avec RS-485 Modbus RTU