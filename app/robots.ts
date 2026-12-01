export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/api/']},sitemap:(process.env.SITE_URL||'https://www.nizamiaschool.com')+'/sitemap.xml'}}
