import { Component } from '@angular/core';


@Component({
  selector: 'app-formation',
  standalone: true,
  imports: [],
  templateUrl: './formation.html',
  styleUrl: './formation.css',
})
export class Formation {
  formations: FormationItem[] = [
    { id: 1, titre: 'Angular Avancé', lieu: 'Bruxelles', date: '2025-11-15', tags: ['Web', 'Angular'] },
    { id: 2, titre: 'TypeScript débutant', lieu: 'Liège', date: '2025-12-02', tags: ['Langage', 'TS'] },
    { id: 3, titre: 'Node.js API', lieu: 'Namur', date: '2026-01-10', tags: ['Back-End', 'JS'] }
  ];
}

interface FormationItem {
  id: number;
  titre: string;
  lieu: string;
  date: string;
  tags: string[];
}
