import React, { useState } from "react";
import {
  ANATOMY_DIAGRAMS,
  PHYSIOLOGY_DIAGRAMS,
  type CurivaDiagram,
  type CurivaDiagramMode
} from "../data/curivaDiagramCatalog";

interface CurivaDiagramAtlasProps {
  subject: "anatomy" | "physiology";
  topicId: string;
  topicTitle: string;
}

const STROKE = "#334155";
const BONE = "#E8D8B8";
const BONE_EDGE = "#9A7B4F";
const MUSCLE = "#E7A0A0";
const ARTERY = "#D9485F";
const VEIN = "#477FB7";
const NERVE = "#D5A52D";
const TEAL = "#168A88";
const PURPLE = "#8B6FC2";
const INK = "#253247";

function SvgText({ x, y, children, size = 11, fill = INK, weight = 600 }: {
  x: number; y: number; children: React.ReactNode; size?: number; fill?: string; weight?: number;
}) {
  return <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} fontFamily="Inter, ui-sans-serif, system-ui, sans-serif">{children}</text>;
}

function FlowArtwork({ diagram }: { diagram: CurivaDiagram }) {
  const items = diagram.labels.slice(0, 5);
  const widths = [170, 170, 170, 170, 170];
  return (
    <g>
      {items.map((item, index) => {
        const y = 30 + index * 48;
        return (
          <g key={item}>
            <rect x="166" y={y} width={widths[index]} height="32" rx="10" fill={index === items.length - 1 ? "#DFF3EF" : "#FFFFFF"} stroke={index === items.length - 1 ? TEAL : "#B7C4D2"} strokeWidth="1.5" />
            <circle cx="183" cy={y + 16} r="9" fill={index === items.length - 1 ? TEAL : "#64748B"} />
            <SvgText x={183} y={y + 20} size={9} fill="#FFFFFF" weight={800}>{index + 1}</SvgText>
            <SvgText x="199" y={y + 20} size={9}>{item.length > 34 ? item.slice(0, 33) + "…" : item}</SvgText>
            {index < items.length - 1 && <path d={"M251 " + (y + 32) + " v15"} stroke={TEAL} strokeWidth="2" fill="none" />}
            {index < items.length - 1 && <path d={"M246 " + (y + 42) + " l5 6 5 -6"} stroke={TEAL} strokeWidth="2" fill="none" />}
          </g>
        );
      })}
    </g>
  );
}

function Artwork({ diagram }: { diagram: CurivaDiagram }) {
  const mode: CurivaDiagramMode = diagram.mode;
  let art: React.ReactNode;
  switch (mode) {
    case "clavicle":
      art = <g>
        <path d="M65 155 C105 78 160 84 210 132 C255 175 295 184 340 145 C383 108 423 95 458 138" fill="none" stroke={BONE_EDGE} strokeWidth="35" strokeLinecap="round" />
        <path d="M65 155 C105 78 160 84 210 132 C255 175 295 184 340 145 C383 108 423 95 458 138" fill="none" stroke={BONE} strokeWidth="27" strokeLinecap="round" />
        <ellipse cx="65" cy="155" rx="24" ry="29" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <ellipse cx="458" cy="138" rx="20" ry="14" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <path d="M284 184 q15 28 30 4 l10 -12" stroke={BONE_EDGE} strokeWidth="5" fill="none" />
        <path d="M336 150 l20 25" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" />
        <path d="M220 154 q-30 25 -60 18" stroke={VEIN} strokeWidth="5" strokeLinecap="round" fill="none" />
        <SvgText x={36} y={218} size={10}>Sternal end</SvgText><SvgText x={406} y={218} size={10}>Acromial end</SvgText>
        <SvgText x={213} y={46} size={10} fill={PURPLE}>Inferior surface markings</SvgText>
        <path d="M280 55 L294 115" stroke={PURPLE} strokeWidth="1.5" strokeDasharray="4 4" />
      </g>;
      break;
    case "bone-long":
      art = <g>
        <path d="M260 28 C224 24 204 48 211 77 C216 96 230 103 233 121 L241 205 C244 224 235 237 226 250 C211 271 225 289 253 291 L271 291 C299 288 309 267 293 248 C282 234 277 221 280 204 L288 121 C290 103 305 96 310 77 C317 48 296 24 260 28 Z" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <path d="M236 105 Q260 120 285 105 M241 211 Q260 199 280 211" fill="none" stroke={BONE_EDGE} strokeWidth="2" />
        <path d="M249 127 L249 194 M270 127 L270 194" stroke="#C3A77E" strokeWidth="2" strokeDasharray="4 5" />
        <circle cx="214" cy="64" r="6" fill={TEAL} /><circle cx="303" cy="72" r="6" fill={PURPLE} />
        <circle cx="282" cy="116" r="6" fill={NERVE} /><circle cx="226" cy="252" r="6" fill={ARTERY} />
        <SvgText x={22} y={70}>Proximal end</SvgText><path d="M115 66 L207 66" stroke={STROKE} strokeWidth="1.2" />
        <SvgText x={333} y={268}>Distal end</SvgText><path d="M326 260 L292 260" stroke={STROKE} strokeWidth="1.2" />
        <SvgText x={335} y={146} size={10}>Shaft</SvgText><path d="M326 142 L282 153" stroke={STROKE} strokeWidth="1.2" />
      </g>;
      break;
    case "bone-flat":
      art = <g>
        <path d="M135 72 Q250 22 382 84 L348 220 Q282 277 155 236 Q101 164 135 72 Z" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <path d="M133 75 Q252 116 348 220" fill="none" stroke={BONE_EDGE} strokeWidth="9" />
        <path d="M170 87 Q260 129 342 193" fill="none" stroke="#C6AA7F" strokeWidth="2" />
        <path d="M140 84 Q170 48 211 51 Q238 65 220 98 L183 126" fill="#E9D5AF" stroke={BONE_EDGE} strokeWidth="3" />
        <circle cx="375" cy="112" r="27" fill="#F4EBDD" stroke={BONE_EDGE} strokeWidth="5" />
        <path d="M351 96 Q399 63 410 90" stroke={BONE_EDGE} strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M145 210 Q205 173 265 188" stroke="#C6AA7F" strokeWidth="3" fill="none" />
        <SvgText x={24} y={278} size={10}>Posterior surface</SvgText><SvgText x={360} y={158} size={10}>Glenoid</SvgText>
      </g>;
      break;
    case "carpal-array":
      art = <g>
        {["Scaphoid", "Lunate", "Triquetrum", "Pisiform"].map((v, i) => <g key={v}>
          <rect x={62 + i * 100} y="78" width="72" height="52" rx="18" fill="#E8D8B8" stroke={BONE_EDGE} strokeWidth="2.5" />
          <SvgText x={98 + i * 100} y="108" size={9} fill={INK}>{["Sca", "Lun", "Triq", "Pis"][i]}</SvgText>
        </g>)}
        {["Trapezium", "Trapezoid", "Capitate", "Hamate"].map((v, i) => <g key={v}>
          <path d={"M" + (61 + i * 100) + " 168 q5 -18 34 -18 h34 q12 8 10 35 l-9 23 h-58 q-17 -15 -11 -40"} fill="#E8D8B8" stroke={BONE_EDGE} strokeWidth="2.5" />
          <SvgText x={98 + i * 100} y="183" size={9} fill={INK}>{["Trap", "Trpd", "Cap", "Ham"][i]}</SvgText>
        </g>)}
        <path d="M55 55 H466" stroke={TEAL} strokeWidth="2" strokeDasharray="5 4" />
        <SvgText x={62} y={42} fill={TEAL}>Proximal row</SvgText><SvgText x={62} y={230} fill={TEAL}>Distal row</SvgText>
        <SvgText x={64} y={264} size={10}>Radial (thumb) side</SvgText><SvgText x={356} y={264} size={10}>Ulnar side</SvgText>
      </g>;
      break;
    case "joint":
      art = <g>
        <path d="M170 30 Q115 75 154 120 Q185 145 222 119 L226 102 Q195 88 203 54 Z" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <path d="M350 270 Q407 220 370 181 Q346 156 310 181 L303 201 Q331 219 319 250 Z" fill={BONE} stroke={BONE_EDGE} strokeWidth="4" />
        <path d="M205 117 Q250 150 311 180" stroke="#77B9BD" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M148 108 Q250 45 375 169 Q410 205 367 239" stroke={PURPLE} strokeWidth="3" fill="none" strokeDasharray="7 5" />
        <path d="M215 122 Q251 150 304 175" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeDasharray="5 4" />
        <path d="M176 128 Q215 190 256 196" stroke={TEAL} strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="252" cy="148" r="6" fill={NERVE} />
        <SvgText x={28} y={54}>Articular surface</SvgText><SvgText x={360} y={277}>Capsule</SvgText>
      </g>;
      break;
    case "breast-section":
      art = <g>
        <path d="M78 73 Q195 28 324 58 Q416 83 420 161 Q416 234 310 244 L117 231 Q71 174 78 73 Z" fill="#F6DDCF" stroke="#C98373" strokeWidth="3" />
        <path d="M92 84 Q205 55 310 82 Q361 97 360 159 Q350 206 282 215" fill="#F7C7B9" stroke="#D58C81" strokeWidth="2" />
        {[0,1,2,3,4,5].map(i => <path key={i} d={"M" + (146 + (i%3)*65) + " " + (107 + Math.floor(i/3)*55) + " q18 -24 37 -2 q9 23 -13 28 q-24 8 -24 -26"} fill="#E4A0A0" stroke="#B96873" strokeWidth="2" />)}
        <path d="M330 126 Q367 135 389 159 L426 157" stroke="#D47F6D" strokeWidth="5" fill="none" />
        <path d="M389 159 l28 0" stroke="#B96873" strokeWidth="8" strokeLinecap="round" />
        <path d="M85 237 Q230 270 380 239" stroke={TEAL} strokeWidth="3" strokeDasharray="6 4" fill="none" />
        <SvgText x={30} y={45}>Skin</SvgText><SvgText x={390} y={120}>Nipple</SvgText><SvgText x={255} y={282} size={10}>Retromammary plane</SvgText>
      </g>;
      break;
    case "plexus":
      art = <g>
        {["C5","C6","C7","C8","T1"].map((v,i)=><g key={v}><circle cx="38" cy={54+i*42} r="14" fill="#E8EAF4" stroke={PURPLE} strokeWidth="2"/><SvgText x={38} y={58+i*42} size={9}>{v}</SvgText></g>)}
        <path d="M52 54 L156 85 M52 96 L156 85 M52 138 L156 138 M52 180 L156 191 M52 222 L156 191" fill="none" stroke={NERVE} strokeWidth="5" strokeLinecap="round"/>
        <path d="M156 85 L228 85 M156 138 L228 138 M156 191 L228 191" stroke={NERVE} strokeWidth="5" fill="none"/>
        <path d="M228 85 L286 108 M228 138 L286 138 M228 191 L286 168" stroke={TEAL} strokeWidth="4" fill="none"/>
        <path d="M286 108 L356 85 M286 138 L356 138 M286 168 L356 191" stroke={PURPLE} strokeWidth="4" fill="none"/>
        {["Musculocutaneous","Axillary","Radial","Median","Ulnar"].map((v,i)=><g key={v}><path d={"M356 " +(85+i*34)+ " L442 " +(42+i*47)} stroke={NERVE} strokeWidth="3" fill="none"/><SvgText x={447} y={46+i*47} size={9}>{["MC","Ax","Rad","Med","Uln"][i]}</SvgText></g>)}
        <SvgText x={135} y={38} size={10}>Roots → trunks</SvgText><SvgText x={248} y={230} size={10}>Divisions → cords</SvgText>
      </g>;
      break;
    case "nerve-course":
      art = <g>
        <path d="M248 24 C207 65 288 80 245 120 C201 162 280 180 244 221 C221 244 242 263 270 282" stroke={NERVE} strokeWidth="9" fill="none" strokeLinecap="round"/>
        <path d="M248 24 C207 65 288 80 245 120 C201 162 280 180 244 221 C221 244 242 263 270 282" stroke="#FFF2B6" strokeWidth="3" fill="none" strokeLinecap="round"/>
        {[62,120,180,240].map((y,i)=><g key={y}><circle cx={246+(i%2?28:-22)} cy={y} r="7" fill={i===1?ARTERY:TEAL}/><path d={"M" +(246+(i%2?28:-22))+" "+y+" L"+(i%2?365:150)+" "+(y-12)} stroke={STROKE} strokeDasharray="3 4" fill="none"/><SvgText x={i%2?370:30} y={y-8} size={10}>{diagram.labels[i] ? diagram.labels[i].slice(0,27) : "Nerve landmark"}</SvgText></g>)}
        <path d="M90 282 H430" stroke="#CBD5E1" strokeWidth="2"/>
        <SvgText x={200} y={292} size={10}>Proximal → distal course</SvgText>
      </g>;
      break;
    case "arterial-tree":
      art = <g>
        <path d="M260 268 C250 215 269 176 260 130 C253 91 260 56 260 28" stroke={ARTERY} strokeWidth="13" fill="none" strokeLinecap="round"/>
        {["M260 68 Q208 47 151 28","M260 106 Q311 80 376 56","M260 143 Q197 124 120 112","M260 177 Q320 160 401 136","M260 213 Q210 205 140 220","M260 239 Q315 232 382 268"].map((path,i)=><path key={i} d={path} stroke={ARTERY} strokeWidth="7" fill="none" strokeLinecap="round"/>)}
        <circle cx="260" cy="130" r="15" fill="#FDE2E2" stroke={ARTERY} strokeWidth="3"/>
        <SvgText x={24} y={25} fill={ARTERY}>Proximal inflow</SvgText><SvgText x={350} y={290} fill={ARTERY}>Distal branches</SvgText>
      </g>;
      break;
    case "region-triangle":
      art = <g>
        <path d="M260 36 L80 258 L440 258 Z" fill="#E9F1F4" stroke={TEAL} strokeWidth="4"/>
        <path d="M260 36 L260 258" stroke={TEAL} strokeWidth="2" strokeDasharray="5 4"/>
        <path d="M80 258 L440 258" stroke={TEAL} strokeWidth="2"/>
        <circle cx="260" cy="134" r="30" fill="#FCE7E7" stroke={ARTERY} strokeWidth="3"/>
        <circle cx="205" cy="205" r="18" fill="#DCEAF7" stroke={VEIN} strokeWidth="2"/>
        <circle cx="315" cy="205" r="18" fill="#FEF3C7" stroke={NERVE} strokeWidth="2"/>
        <SvgText x={260} y={139} size={10}>Contents</SvgText><SvgText x={260} y={23}>Apex / base</SvgText>
        <SvgText x={26} y={286} size={10}>Boundary 1</SvgText><SvgText x={395} y={286} size={10}>Boundary 2</SvgText>
      </g>;
      break;
    case "chest-muscles":
      art = <g>
        <path d="M160 32 Q92 45 78 112 L104 258 Q260 294 416 258 L442 112 Q428 45 360 32" fill="#F2E9E5" stroke={STROKE} strokeWidth="3"/>
        <path d="M260 58 Q194 60 125 130 Q166 200 260 214 Q354 200 395 130 Q326 60 260 58 Z" fill={MUSCLE} stroke="#B96873" strokeWidth="3"/>
        <path d="M260 113 L155 234 M260 113 L365 234" stroke="#B96873" strokeWidth="3" fill="none"/>
        <path d="M260 90 Q210 120 204 196 Q260 218 316 196 Q310 120 260 90" fill="#D98F92" stroke="#A95768" strokeWidth="2"/>
        <SvgText x={177} y={45} size={10}>Pectoral region</SvgText><SvgText x={280} y={276} size={10}>Anterior chest wall</SvgText>
      </g>;
      break;
    case "fascia":
      art = <g>
        {[0,1,2,3,4].map(i=><g key={i}><path d={"M70 "+(62+i*42)+" Q260 "+(32+i*42)+" 450 "+(62+i*42)} stroke={[PURPLE,TEAL,"#C58A78",NERVE,VEIN][i]} strokeWidth="16" fill="none" strokeLinecap="round" opacity="0.76"/><path d={"M70 "+(78+i*42)+" Q260 "+(48+i*42)+" 450 "+(78+i*42)} stroke="#FFFFFF" strokeWidth="2" fill="none" strokeDasharray="5 5"/></g>)}
        <SvgText x={24} y={30}>Superficial</SvgText><SvgText x={390} y={286}>Deep</SvgText>
        <path d="M95 42 V260 M88 52 L95 42 L102 52" stroke={STROKE} strokeWidth="2" fill="none"/>
      </g>;
      break;
    case "abdomen-grid":
      art = <g>
        <rect x="102" y="34" width="316" height="236" rx="28" fill="#F8E8DD" stroke="#B67F6B" strokeWidth="3"/>
        {[1,2].map(i=><path key={"v"+i} d={"M"+(102+i*105.33)+" 34 V270"} stroke="#B67F6B" strokeWidth="2.5"/>)}
        {[1,2].map(i=><path key={"h"+i} d={"M102 "+(34+i*78.67)+" H418"} stroke="#B67F6B" strokeWidth="2.5"/>)}
        {["R hypo","Epigastric","L hypo","R lumbar","Umbilical","L lumbar","R iliac","Hypogastric","L iliac"].map((v,i)=><SvgText key={v} x={154+(i%3)*105.3} y={80+Math.floor(i/3)*78.7} size={9}>{v}</SvgText>)}
      </g>;
      break;
    case "wall-layers":
      art = <g>
        {["Skin","Superficial fascia","External oblique","Internal oblique","Transversus abdominis","Transversalis fascia","Extraperitoneal fat","Peritoneum"].map((v,i)=><g key={v}>
          <rect x="78" y={28+i*31} width="360" height="24" rx="7" fill={["#F4D6C7","#F7E7BF","#DFA4A4","#D17F89","#B96873","#A8A1C8","#F7E7BF","#A7D3D0"][i]} stroke="#8B93A1" strokeWidth="1"/>
          <SvgText x="92" y={44+i*31} size={10}>{v}</SvgText>
        </g>)}
      </g>;
      break;
    case "inguinal-canal":
      art = <g>
        <path d="M85 225 L430 100" stroke={BONE_EDGE} strokeWidth="16" fill="none" strokeLinecap="round"/>
        <path d="M115 90 Q246 42 394 168" stroke={PURPLE} strokeWidth="12" fill="none" strokeLinecap="round"/>
        <path d="M140 116 Q248 75 370 182" stroke={TEAL} strokeWidth="7" strokeDasharray="7 5" fill="none"/>
        <ellipse cx="145" cy="115" rx="22" ry="15" fill="#FFFFFF" stroke={PURPLE} strokeWidth="3"/>
        <ellipse cx="365" cy="180" rx="22" ry="15" fill="#FFFFFF" stroke={TEAL} strokeWidth="3"/>
        <path d="M143 118 Q249 74 367 177" stroke={NERVE} strokeWidth="4" fill="none" strokeLinecap="round"/>
        <SvgText x={40} y={73}>Deep ring</SvgText><SvgText x={375} y={221}>Superficial ring</SvgText><SvgText x={160} y={275} size={10}>Inguinal ligament forms the floor</SvgText>
      </g>;
      break;
    case "stomach":
      art = <g>
        <path d="M218 34 Q183 52 192 95 Q203 130 177 156 Q140 194 172 234 Q202 276 282 255 Q355 234 368 174 Q377 127 343 103 Q316 84 309 52 Q303 25 277 29 Q254 34 255 69 Q253 88 237 88 Q222 82 218 34 Z" fill="#EBAE9E" stroke="#A95E59" strokeWidth="4"/>
        <path d="M256 72 Q274 109 312 116 Q352 125 348 178" fill="none" stroke="#C76D69" strokeWidth="5"/>
        <path d="M173 234 Q232 270 282 255" stroke="#A95E59" strokeWidth="3" fill="none"/>
        <SvgText x={26} y={54}>Fundus</SvgText><path d="M85 52 L205 64" stroke={STROKE} strokeWidth="1.2"/>
        <SvgText x={378} y={93}>Cardia</SvgText><path d="M374 97 L309 71" stroke={STROKE} strokeWidth="1.2"/>
        <SvgText x={374} y={222}>Pylorus</SvgText><path d="M365 216 L345 190" stroke={STROKE} strokeWidth="1.2"/>
      </g>;
      break;
    case "liver":
      art = <g>
        <path d="M72 98 Q116 38 225 53 Q322 37 439 98 Q456 134 426 196 Q388 242 284 231 Q209 262 127 218 Q78 185 72 98 Z" fill="#A85A4B" stroke="#793B36" strokeWidth="4"/>
        <path d="M270 60 Q250 122 288 223" stroke="#E7B19D" strokeWidth="3" fill="none"/>
        <path d="M280 145 Q317 110 352 126 Q370 138 350 169" stroke="#F1D3A8" strokeWidth="4" fill="none"/>
        <path d="M292 140 L353 181" stroke={TEAL} strokeWidth="5" fill="none"/>
        <SvgText x={94} y={125} size={11} fill="#FFFFFF">Right lobe</SvgText><SvgText x={305} y={96} size={11} fill="#FFFFFF">Left lobe</SvgText>
        <SvgText x={305} y={205} size={10} fill="#FFFFFF">Porta hepatis</SvgText>
      </g>;
      break;
    case "kidney":
      art = <g>
        <path d="M244 30 C125 7 85 102 113 190 C136 267 220 285 272 225 C296 198 286 172 330 157 C365 145 376 116 351 90 C323 61 287 50 244 30 Z" fill="#B85F54" stroke="#813A37" strokeWidth="4"/>
        <path d="M264 80 Q220 105 216 165 Q233 214 274 218 Q252 166 304 140 Q338 122 315 100" fill="#E6B2A1" stroke="#813A37" strokeWidth="3"/>
        {[0,1,2,3].map(i=><path key={i} d={"M"+(190+i*18)+" "+(101+i*18)+" Q"+(228+i*13)+" "+(120+i*12)+" "+(256+i*7)+" "+(147+i*10)} stroke="#EBC9A8" strokeWidth="8" fill="none"/>)}
        <path d="M320 133 Q380 152 420 192" stroke="#F0D7A8" strokeWidth="9" fill="none"/>
        <path d="M322 125 Q374 116 416 96" stroke={ARTERY} strokeWidth="6" fill="none"/>
        <path d="M324 143 Q376 171 418 164" stroke={VEIN} strokeWidth="6" fill="none"/>
        <SvgText x={35} y={42}>Cortex</SvgText><SvgText x={35} y={76}>Medulla</SvgText><SvgText x={378} y={220}>Ureter</SvgText>
      </g>;
      break;
    case "skeleton":
      art = <g>
        <path d="M243 25 L275 25 L284 78 L238 78 Z" fill={BONE} stroke={BONE_EDGE} strokeWidth="3"/>
        <path d="M250 78 L230 128 L290 128 L270 78" fill={BONE} stroke={BONE_EDGE} strokeWidth="3"/>
        <path d="M230 128 L206 154 L220 174 L260 168 L300 174 L314 154 L290 128" fill={BONE} stroke={BONE_EDGE} strokeWidth="3"/>
        <path d="M220 174 L200 226 L180 278 M300 174 L320 226 L340 278" stroke={BONE_EDGE} strokeWidth="16" strokeLinecap="round" fill="none"/>
        <path d="M200 226 L180 278 M320 226 L340 278" stroke={BONE} strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M180 278 L140 285 M340 278 L380 285" stroke={BONE_EDGE} strokeWidth="8" strokeLinecap="round"/>
        <circle cx="230" cy="154" r="13" fill="#E8D8B8" stroke={BONE_EDGE} strokeWidth="2"/><circle cx="290" cy="154" r="13" fill="#E8D8B8" stroke={BONE_EDGE} strokeWidth="2"/>
        <SvgText x={30} y={288}>Weight-bearing chain</SvgText><path d="M160 280 L205 245" stroke={TEAL} strokeWidth="3" fill="none"/>
      </g>;
      break;
    case "feedback":
    case "baroreflex":
      art = <g>
        {[["Stimulus",70,44],["Sensor",310,44],["Control centre",310,208],["Effector",70,208]].map(([name,x,y],i)=><g key={String(name)}>
          <rect x={Number(x)} y={Number(y)} width="142" height="46" rx="12" fill={i===3?"#E0F2F1":"#FFFFFF"} stroke={[PURPLE,TEAL,VEIN,ARTERY][i]} strokeWidth="2"/>
          <SvgText x={Number(x)+71} y={Number(y)+27} size={10}>{String(name)}</SvgText>
        </g>)}
        <path d="M212 67 H304 M375 90 V202 M304 231 H220 M141 202 V96" fill="none" stroke={TEAL} strokeWidth="3" strokeDasharray="6 4"/>
        <path d="M294 61 l10 6 -10 6 M369 192 l6 10 6 -10 M230 225 l-10 6 10 6 M135 106 l6 -10 6 10" fill="none" stroke={TEAL} strokeWidth="2"/>
        <circle cx="260" cy="150" r="25" fill="#F2F5F9" stroke="#CBD5E1" strokeWidth="2"/><SvgText x={260} y={154} size={9}>Feedback</SvgText>
        <SvgText x={185} y={294} size={10} fill={TEAL}>Corrective response</SvgText>
      </g>;
      break;
    case "membrane":
      art = <g>
        {[0,1].map(row=><g key={row}>{Array.from({length:13},(_,i)=><g key={i}>
          <circle cx={53+i*34} cy={94+row*100} r="10" fill="#8BC7C1" stroke={TEAL} strokeWidth="1.5"/>
          <path d={"M"+(49+i*34)+" "+(104+row*100)+" l-4 36 M"+(57+i*34)+" "+(104+row*100)+" l4 36"} stroke="#D3A96D" strokeWidth="4" strokeLinecap="round"/>
        </g>)}</g>)}
        <rect x="230" y="79" width="60" height="130" rx="20" fill="#A8B9D7" stroke="#61769B" strokeWidth="3"/>
        <path d="M245 92 V195 M275 92 V195" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="5 4"/>
        <rect x="345" y="83" width="52" height="120" rx="20" fill="#D6B6E8" stroke={PURPLE} strokeWidth="3"/>
        <path d="M371 95 V193" stroke="#FFFFFF" strokeWidth="5"/>
        <SvgText x={22} y={50}>Extracellular</SvgText><SvgText x={220} y={248}>Channel</SvgText><SvgText x={342} y={248}>Carrier</SvgText><SvgText x={22} y={280}>Intracellular</SvgText>
      </g>;
      break;
    case "hemoglobin":
      art = <g>
        {[[190,105],[318,105],[190,210],[318,210]].map(([x,y],i)=><g key={i}>
          <ellipse cx={x} cy={y} rx="58" ry="43" fill={i%2?"#A9C7DF":"#E7A0A0"} stroke={i%2?VEIN:"#B96873"} strokeWidth="3"/>
          <circle cx={x} cy={y} r="17" fill="#D7A83D" stroke="#946A19" strokeWidth="3"/>
          <SvgText x={x} y={y+4} size={10} fill="#FFFFFF">Fe²⁺</SvgText>
        </g>)}
        <path d="M190 105 L318 105 M190 210 L318 210 M190 105 L190 210 M318 105 L318 210" stroke="#64748B" strokeWidth="2" strokeDasharray="4 5"/>
        <SvgText x={260} y={36} size={12}>HbA tetramer</SvgText><SvgText x={260} y={282} size={10}>4 haem groups · reversible O₂ binding</SvgText>
      </g>;
      break;
    case "iron-path":
      art = <g>
        {["Duodenum","Enterocyte","Transferrin","Bone marrow","Ferritin stores"].map((v,i)=><g key={v}>
          <rect x={25+i*98} y="118" width="82" height="64" rx="12" fill={i===3?"#FCE7E7":"#FFFFFF"} stroke={[TEAL,PURPLE,VEIN,ARTERY,NERVE][i]} strokeWidth="2"/>
          <SvgText x={66+i*98} y="145" size={9}>{v.split(" ")[0]}</SvgText><SvgText x={66+i*98} y="158" size={9}>{v.split(" ")[1]||""}</SvgText>
          {i<4&&<path d={"M"+(107+i*98)+" 150 h-1 m-1 0 h-1"} stroke={TEAL} strokeWidth="2"/>}
        </g>)}
        <path d="M108 150 H120 M206 150 H218 M304 150 H316 M402 150 H414" stroke={TEAL} strokeWidth="3" fill="none"/>
        <path d="M200 211 Q258 250 320 212" stroke={PURPLE} strokeWidth="3" fill="none" strokeDasharray="5 5"/>
        <SvgText x={260} y={265} size={10} fill={PURPLE}>Hepcidin regulates ferroportin</SvgText>
      </g>;
      break;
    case "cardiac-cycle":
      art = <g>
        <circle cx="260" cy="152" r="108" fill="#F7F9FC" stroke="#CCD6E2" strokeWidth="3"/>
        {["Atrial\nsystole","Isovol.\ncontraction","Ejection","Isovol.\nrelaxation","Rapid\nfilling","Diastasis"].map((v,i)=>{
          const a=(Math.PI*2*i/6)-Math.PI/2; const x=260+85*Math.cos(a); const y=152+85*Math.sin(a);
          return <g key={v}><circle cx={x} cy={y} r="34" fill={i<3?"#FCE7E7":"#E2F2F1"} stroke={i<3?ARTERY:TEAL} strokeWidth="2"/><SvgText x={x} y={y+3} size={8}>{v.split("\n")[0]}</SvgText></g>;
        })}
        <path d="M260 28 l-7 14 h14 z" fill={TEAL}/><SvgText x={260} y={294} size={10}>Chronological sequence</SvgText>
      </g>;
      break;
    case "pressure-volume":
      art = <g>
        <path d="M90 260 V40 M90 260 H450" stroke={INK} strokeWidth="3" fill="none"/>
        <path d="M150 230 L150 84 Q150 56 181 56 L356 56 Q390 58 392 95 L392 230 Z" fill="#FCE7E7" fillOpacity="0.55" stroke={ARTERY} strokeWidth="4"/>
        <path d="M150 230 Q220 238 300 230" stroke={TEAL} strokeWidth="3" fill="none"/>
        <path d="M150 84 L150 230 M392 95 L392 230" stroke={ARTERY} strokeWidth="2" strokeDasharray="4 4"/>
        <SvgText x={24} y={44} size={10}>Pressure</SvgText><SvgText x={410} y={284} size={10}>Volume</SvgText>
        <SvgText x={108} y={252} size={9}>ESV</SvgText><SvgText x={380} y={252} size={9}>EDV</SvgText><SvgText x={255} y={42} size={10}>Ejection</SvgText>
      </g>;
      break;
    case "nephron":
      art = <g>
        <circle cx="116" cy="83" r="40" fill="#F8DDDA" stroke={ARTERY} strokeWidth="3"/>
        {Array.from({length:7},(_,i)=><path key={i} d={"M"+(83+i*10)+" "+(57+(i%2)*8)+" q-15 18 0 38"} stroke={ARTERY} strokeWidth="2" fill="none"/>)}
        <path d="M156 83 C226 37 256 70 225 124 C196 174 251 202 310 172 C373 142 412 176 390 230" stroke={TEAL} strokeWidth="13" fill="none" strokeLinecap="round"/>
        <path d="M225 124 C172 153 169 232 231 247 C280 258 314 219 310 172" stroke={VEIN} strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path d="M390 230 V280" stroke={PURPLE} strokeWidth="15" strokeLinecap="round"/>
        <SvgText x={50} y={25}>Glomerulus</SvgText><SvgText x={252} y={66}>Proximal tubule</SvgText><SvgText x={254} y={285}>Collecting duct</SvgText><SvgText x={48} y={290}>Bowman's capsule</SvgText>
      </g>;
      break;
    case "filtration":
      art = <g>
        {["Fenestrated endothelium","Basement membrane","Podocyte slit diaphragm","Bowman's space"].map((v,i)=><g key={v}>
          <rect x="60" y={48+i*56} width="400" height="38" rx="8" fill={["#EFC0BE","#E7D7C4","#D8C9EB","#DBEFED"][i]} stroke="#8190A4" strokeWidth="1.5"/>
          <SvgText x={76} y={72+i*56}>{v}</SvgText>
        </g>)}
        <path d="M260 24 V42 M254 35 L260 43 L266 35" stroke={ARTERY} strokeWidth="3" fill="none"/>
        <path d="M260 270 V294 M254 285 L260 293 L266 285" stroke={TEAL} strokeWidth="3" fill="none"/>
      </g>;
      break;
    case "erythroid-stages":
      art = <g>
        {["Pro","Baso","Poly","Ortho","Retic","RBC"].map((v,i)=><g key={v}>
          <circle cx={58+i*82} cy="145" r={30-i*2.5} fill={["#6F3A55","#8C465B","#B7565B","#D27A75","#D98D82","#DFA7A0"][i]} stroke="#7B4450" strokeWidth="2"/>
          {i<4 && <circle cx={58+i*82} cy="145" r={14-i*2.5} fill="#55324F" opacity="0.9"/>}
          {i===4 && <circle cx={58+i*82} cy="145" r="8" fill="#7C5264" opacity="0.6"/>}
          <SvgText x={58+i*82} y={204} size={9}>{v}</SvgText>
          {i<5&&<path d={"M"+(89+i*82)+" 145 h16"} stroke={TEAL} strokeWidth="2.5"/>}
        </g>)}
        <SvgText x={260} y={45} size={11}>Nucleus condenses → extrudes</SvgText><SvgText x={260} y={262} size={10}>Cell size decreases during maturation</SvgText>
      </g>;
      break;
    case "blood-groups":
      art = <g>
        <rect x="52" y="42" width="416" height="218" rx="14" fill="#FFFFFF" stroke="#B8C4D3" strokeWidth="2"/>
        {[0,1,2].map(i=><path key={"h"+i} d={"M52 "+(96+i*54)+" H468"} stroke="#CBD5E1" strokeWidth="1.5"/>)}
        {[0,1,2].map(i=><path key={"v"+i} d={"M156 "+(42+i*104)+" V260"} stroke="#CBD5E1" strokeWidth="1.5"/>)}
        {["Group","RBC antigens","Plasma antibodies","A","A","Anti-B","B","B","Anti-A","AB","A and B","Neither","O","Neither","Anti-A & B"].map((v,i)=>{
          const row=Math.floor(i/3), col=i%3;
          return <SvgText key={i} x={104+col*136} y={74+row*54} size={i<3?10:11} weight={i<3?800:600}>{v}</SvgText>;
        })}
        <SvgText x={260} y={290} size={10}>Rh D is considered separately</SvgText>
      </g>;
      break;
    case "alveolus":
      art = <g>
        {[[160,95],[220,70],[280,95],[155,160],[220,170],[286,160]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="40" fill="#F7D8D0" stroke="#C87972" strokeWidth="3"/>)}
        <path d="M60 238 C150 198 220 290 310 228 S420 202 470 246" fill="none" stroke={ARTERY} strokeWidth="17" strokeLinecap="round"/>
        <path d="M60 258 C150 218 220 310 310 248 S420 222 470 266" fill="none" stroke={VEIN} strokeWidth="8" strokeLinecap="round"/>
        <path d="M210 202 V180 M204 188 L210 180 L216 188" stroke={VEIN} strokeWidth="3" fill="none"/>
        <path d="M245 178 V202 M239 194 L245 202 L251 194" stroke={ARTERY} strokeWidth="3" fill="none"/>
        <SvgText x={20} y={35}>Alveolar air</SvgText><SvgText x={335} y={290} size={10}>Pulmonary capillary</SvgText>
      </g>;
      break;
    case "oxygen-curve":
      art = <g>
        <path d="M78 260 V30 M78 260 H458" stroke={INK} strokeWidth="3" fill="none"/>
        <path d="M88 246 C125 243 146 226 166 190 C190 145 206 80 270 63 C340 45 400 48 442 48" stroke={TEAL} strokeWidth="5" fill="none"/>
        <path d="M88 246 C125 243 146 226 166 190 C190 145 206 80 270 63 C340 45 400 48 442 48 L442 260 L88 260 Z" fill="#DFF3EF" opacity="0.5"/>
        <path d="M244 60 V260" stroke="#94A3B8" strokeDasharray="5 5" strokeWidth="1.5"/>
        <SvgText x={12} y={34} size={10}>Hb saturation</SvgText><SvgText x={390} y={286} size={10}>PO₂</SvgText>
        <SvgText x={300} y={115} size={10} fill={TEAL}>Sigmoid curve</SvgText><SvgText x={90} y={282} size={9}>Low PO₂</SvgText>
      </g>;
      break;
    case "synapse":
      art = <g>
        <path d="M95 20 Q85 22 85 54 V130 Q85 156 112 156 H408 Q435 156 435 130 V54 Q435 22 408 20 Z" fill="#E8D8B8" stroke={BONE_EDGE} strokeWidth="3"/>
        {Array.from({length:8},(_,i)=><circle key={i} cx={137+(i%4)*75} cy={62+Math.floor(i/4)*48} r="14" fill="#D7A83D" stroke="#9B741E" strokeWidth="2"/>)}
        <path d="M80 178 H440" stroke={PURPLE} strokeWidth="4" strokeDasharray="5 4"/>
        {Array.from({length:9},(_,i)=><g key={i}><rect x={99+i*39} y="195" width="20" height="28" rx="7" fill="#A8C9E3" stroke={VEIN} strokeWidth="2"/></g>)}
        <path d="M95 244 Q260 280 425 244" stroke={TEAL} strokeWidth="5" fill="none"/>
        <SvgText x={20} y={16}>Presynaptic terminal</SvgText><SvgText x={365} y={175} size={10}>Synaptic cleft</SvgText><SvgText x={20} y={284} size={10}>Motor end plate</SvgText>
      </g>;
      break;
    default:
      art = <FlowArtwork diagram={diagram}/>;
  }

  return (
    <svg viewBox="0 0 520 310" role="img" aria-label={diagram.title + ". " + diagram.caption} className="block w-full h-auto">
      <rect x="0" y="0" width="520" height="310" rx="22" fill="#F7F9FC" />
      <path d="M20 18 H500" stroke="#DDE5EE" strokeWidth="1"/>
      {art}
      <text x="20" y="302" fontSize="8" letterSpacing="2" fill="#64748B" fontWeight="800">CURIVA • ORIGINAL VECTOR STUDY ATLAS</text>
    </svg>
  );
}

function DiagramCard({ diagram, subject }: { diagram: CurivaDiagram; subject: "anatomy" | "physiology" }) {
  const [labelsVisible, setLabelsVisible] = useState(true);
  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-white dark:bg-zinc-950 shadow-soft-sm">
      <div className="border-b border-border/60 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-primary">
            {subject === "anatomy" ? "Anatomy plate" : "Physiology mechanism"}
          </span>
          <button
            type="button"
            onClick={() => setLabelsVisible(value => !value)}
            className="rounded-xl border border-border px-3 py-2 text-[10px] font-bold text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
            aria-pressed={!labelsVisible}
          >
            {labelsVisible ? "Practise: hide labels" : "Reveal labels"}
          </button>
        </div>
        <h3 className="mt-3 text-base font-black leading-tight text-text-primary">{diagram.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">{diagram.caption}</p>
      </div>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(220px,0.75fr)]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          <Artwork diagram={diagram}/>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.15em] text-text-secondary">Structure key</h4>
            {labelsVisible ? (
              <ol className="mt-2 space-y-2">
                {diagram.labels.map((label, index) => (
                  <li key={label} className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[9px] font-black text-primary">{index + 1}</span>
                    <span>{label}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 rounded-xl bg-bg-secondary p-3 text-xs leading-relaxed text-text-secondary">
                Try naming the structures from the illustration before revealing the key.
              </p>
            )}
          </div>
          <div className="border-t border-border/60 pt-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.15em] text-text-secondary">Exam drawing sequence</h4>
            <ol className="mt-2 space-y-2">
              {diagram.drawingSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-2 text-[11px] leading-relaxed text-text-secondary">
                  <span className="font-black text-primary">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 bg-bg-secondary/60 px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
        Curiva original vector artwork · Educational schematic · Not to scale
      </div>
    </article>
  );
}

export default function CurivaDiagramAtlas({ subject, topicId, topicTitle }: CurivaDiagramAtlasProps) {
  const diagrams = (subject === "anatomy" ? ANATOMY_DIAGRAMS : PHYSIOLOGY_DIAGRAMS)[topicId] ?? [];
  return (
    <section className="space-y-6" aria-label={subject === "anatomy" ? "Original anatomy diagrams" : "Original physiology diagrams"}>
      <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.08] via-bg-primary to-accent/[0.06] p-5 sm:p-7">
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-primary">
              Curiva Original Visual Series
            </span>
            <h2 className="text-xl font-black tracking-tight text-text-primary sm:text-2xl">
              {subject === "anatomy" ? "Illustration Blueprint" : "Visuals & Diagrams"}
            </h2>
            <p className="text-xs leading-relaxed text-text-secondary">
              {topicTitle} · Bespoke vector study plates, labelled structures and exam drawing sequences created for Curiva.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-right dark:bg-zinc-900/80">
            <p className="text-lg font-black tabular-nums text-primary">{diagrams.length}</p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-text-tertiary">Original diagrams</p>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl"/>
      </div>
      {diagrams.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {diagrams.map(diagram => <DiagramCard key={diagram.id} diagram={diagram} subject={subject}/>)}
        </div>
      ) : (
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 text-sm text-text-secondary">
          A Curiva diagram set is not yet available for this topic. This is an explicit missing-content state, not a reused illustration.
        </div>
      )}
      <p className="text-[10px] leading-relaxed text-text-tertiary">
        These are original educational schematics for study and revision. They are not to scale and should be cross-checked with the cited anatomy or physiology text before use in formal clinical work.
      </p>
    </section>
  );
}
