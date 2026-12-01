import fs from 'node:fs/promises'; import path from 'node:path';
export const base='https://www.nizamiaschool.com/uploads/media/';
export interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  body: string;
}

export interface SchoolContent {
  admission: string;
  news: NewsItem[];
  gallery: { title: string; image: string }[];
}

export const defaults: SchoolContent = {admission:'Enquire about admissions',news:[{id:'annual-day',title:'Annual Day Celebration',date:'2019-12-19',image:base+'annual-day.jpg',body:'The school celebrates its community through its annual day programme. This is an archived event from the previous school website.'},{id:'museum',title:'Bio-diversity Museum Visit',date:'2019-08-02',image:'',body:'An archived educational visit listed on the previous school website.'},{id:'flowers',title:'Flower’s Day',date:'2019-08-26',image:'',body:'An archived school celebration listed on the previous school website.'}],gallery:[{title:'School campus',image:base+'video1.jpg'},{title:'Annual Day',image:base+'annual-day.jpg'}]};
export const file=path.join(process.env.DATA_DIR||path.join(process.cwd(),'data'),'content.json');
export async function content(): Promise<SchoolContent>{try{return JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e instanceof Error && 'code' in e && e.code==='ENOENT')return defaults;throw e}}
