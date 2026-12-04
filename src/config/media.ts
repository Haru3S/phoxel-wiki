export interface WikiMedia { id:string; src:string; alt:string; width:number; height:number }
// Registry alternatives are deliberate author content, never guessed from filenames.
export const wikiMedia: WikiMedia[] = [
  { id:'example-a.svg',src:'/media/example-a.svg',alt:'A neutral square beside the label Sample A.',width:640,height:360 },
  { id:'example-b.svg',src:'/media/example-b.svg',alt:'A neutral circle beside the label Sample B.',width:640,height:360 },
];
