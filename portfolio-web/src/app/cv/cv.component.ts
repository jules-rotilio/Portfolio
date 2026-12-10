import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';

interface School {
  years: string;
  title: string;
  place: string;
}

interface Experience {
  company: string;
  kind: 'Alternance' | 'Stage' | 'CDD' | 'Temps partiel';
  period: string;
  place: string;
  missions: string[];
  technologies: string[];
}

interface SkillGroup {
  title: string;
  /** Nom de l'icône Bootstrap Icons, sans le préfixe « bi- ». */
  icon: string;
  items: string[];
  /** Compétences absentes des CV actuels, affichées en retrait. */
  past: string[];
}

@Component({
  selector: 'app-cv',
  imports: [NgTemplateOutlet],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.scss'
})
export class CVComponent {
  schools: School[] = [
    { years: '2024–25', title: 'Stages niveau master', place: 'Lyon' },
    { years: '2022', title: 'Licence Professionnelle ASSR — Cybersécurité', place: "IUT d'Auxerre" },
    { years: '2021', title: 'DUT Réseaux et Télécommunications', place: "IUT d'Auxerre" },
    { years: '2019', title: "Bac Scientifique — Sciences de l'ingénieur", place: 'Joigny' }
  ];

  experiences: Experience[] = [
    {
      company: 'EDiCS',
      kind: 'CDD',
      period: 'nov. 2025 – janv. 2026',
      place: 'Écully',
      missions: [
        "Chargé d'exploitation et applications : scripts Bash de traitement et d'automatisation des productions.",
        'Analyse des rapports et résolution des incidents.',
        'Relation avec les clients et les partenaires.'
      ],
      technologies: ['Bash', 'Exploitation', "Gestion d'incidents"]
    },
    {
      company: 'Habitat et Humanisme',
      kind: 'CDD',
      period: 'déc. 2023 – sept. 2025',
      place: 'Caluire-et-Cuire',
      missions: [
        'Git : utilisation des branches de développement.',
        "Création d'un module Python : requêtes SQL (PostgreSQL) et automatisation de traitements.",
        'Interfaces web internes en PHP.',
        'Formulaires PowerApps et automatisations Power Automate.',
        "PowerShell : archivage ZIP, envoi d'e-mails, upload via l'API SharePoint."
      ],
      technologies: ['Git', 'Python', 'SQL (PostgreSQL)', 'PHP', 'Power Platform', 'PowerShell', 'SharePoint']
    },
    {
      company: 'Winciel',
      kind: 'Temps partiel',
      period: 'janv. – sept. 2023',
      place: 'Lyon',
      missions: [
        "Développement d'un script Bash de déploiement de l'ERP sur les serveurs Linux clients.",
        "Service C# : communication avec une API SOAP et génération d'images (étiquettes de transport).",
        "PowerShell + SQLite : analyse des journaux Windows et blocage automatique des adresses IP malveillantes."
      ],
      technologies: ['Bash', 'Linux', 'C#', 'SOAP', 'PowerShell', 'SQLite']
    },
    {
      company: "Conseil Départemental de l'Yonne",
      kind: 'Alternance',
      period: 'oct. 2021 – sept. 2022',
      place: 'Perrigny',
      missions: [
        "Veille des vulnérabilités via les publications de l'ANSSI et des journaux américains sur la sécurité informatique.",
        'Mise en place du Bastion Wallix avec Wavestone, dans le cadre de France Relance (ANSSI).',
        'Pentesting avec des outils de découverte de vulnérabilités et patch de serveurs vulnérables.',
        "Administration Active Directory : consultation et modification des informations des ordinateurs et utilisateurs.",
        "Développement d'un programme pour changer de réseau entre le réseau du Conseil Départemental et celui des collèges, facilitant le développement et le support téléphonique.",
        "Développement d'un script PowerShell pour prévenir par mail les utilisateurs AD de l'expiration de leur mot de passe.",
        "Gestion d'une solution d'emailing de prévention du phishing."
      ],
      technologies: ['Veille sécurité', 'Wallix', 'Pentesting', 'Active Directory', 'PowerShell', 'Anti-phishing']
    },
    {
      company: "Centre hospitalier d'Auxerre",
      kind: 'Stage',
      period: 'avr. – juin 2021',
      place: 'Auxerre',
      missions: [
        'Support téléphonique.',
        'Préparation et déploiement de postes, ajout automatique dans un domaine AD via SCCM.',
        "Écriture d'un script PowerShell de diagnostic des différents points de l'installation.",
        'Gestion des tickets avec GLPI.'
      ],
      technologies: ['SCCM', 'Active Directory', 'PowerShell', 'GLPI']
    }
  ];

  skillGroups: SkillGroup[] = [
    {
      title: 'Langages',
      icon: 'code-slash',
      items: ['C#', 'SQL · PostgreSQL, MySQL, MariaDB', 'TypeScript', 'PHP', 'HTML, CSS, JavaScript', 'Python', 'PowerShell', 'Bash'],
      past: ['C++']
    },
    {
      title: 'Frameworks',
      icon: 'stack',
      items: ['ASP.NET Core', 'WinForms', 'WPF', 'Avalonia', 'PySide6', 'FastAPI', 'Angular'],
      past: ['Laravel', 'Entity Framework', 'Zend Framework MVC']
    },
    {
      title: 'DevOps',
      icon: 'git',
      items: ['Git', 'Docker', 'OpenTelemetry'],
      past: ['GitHub, GitLab', 'Visual Studio, VS Code', 'Postman']
    },
    {
      title: 'Tests',
      icon: 'check2-circle',
      items: ['C# : xUnit', 'Python : unittest', 'TypeScript : Jasmine'],
      past: []
    },
    {
      title: 'Sécurité',
      icon: 'shield-lock',
      items: ['Kali', 'Nmap', 'Nuclei', 'Honeypot', 'Fail2ban', 'Firewall'],
      past: ['Burp Suite']
    },
    {
      title: 'Réseau & systèmes',
      icon: 'hdd-network',
      items: ['Active Directory', 'DNS', 'Nginx', 'Windows 11', 'Windows Server', 'Certificats', 'Debian/Ubuntu', 'OpenWrt'],
      past: []
    },
    {
      title: 'Monitoring',
      icon: 'graph-up',
      items: ['Prometheus', 'Grafana'],
      past: []
    }
  ];

  /** Affichés après le bloc Langues. */
  groupsAfterLanguages: SkillGroup[] = [
    { title: 'Connaissances', icon: 'lightbulb', items: ['REST APIs', 'Flux RSS', 'Suite MS Office'], past: ['Jira', 'Trello', 'Figma'] },
    { title: 'IA', icon: 'stars', items: ['Claude', 'Copilot'], past: [] }
  ];

  languages = [
    { name: 'Français', level: 'Natif' },
    { name: 'Anglais', level: 'TOEIC C1 (> 900 points)' }
  ];

  /** Sur téléphone, les missions sont repliables : seules celles de la première expérience sont ouvertes au départ. */
  private openMissions = new Set<number>([0]);

  isOpen(index: number): boolean {
    return this.openMissions.has(index);
  }

  toggleMissions(index: number): void {
    if (!this.openMissions.delete(index)) {
      this.openMissions.add(index);
    }
  }
}
