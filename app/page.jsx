import {siNextdotjs,siReact,siNodedotjs,siMongodb,siLangchain,siDocker,siGithub,siExpress} from 'simple-icons'
import Portfolio from './portfolio'
export default function Page(){
 const icons=[siNextdotjs,siReact,siNodedotjs,siExpress,siMongodb,siLangchain,siDocker]
 return <Portfolio github={siGithub.path}><div className="tools" aria-label="Tools and frameworks">{icons.map(i=><span key={i.title}><svg aria-hidden viewBox="0 0 24 24"><path d={i.path}/></svg>{i.title}</span>)}</div></Portfolio>
}
