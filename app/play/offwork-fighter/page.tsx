import type {Metadata} from "next";
import {OffworkFighterGame} from "@/components/offwork-fighter/offwork-fighter-game";

export const metadata:Metadata={title:"下班格斗社 在线试玩",description:"程序员阿码 VS 王总的 ClarkLab 横屏 H5 1V1 格斗视觉试玩。"};

export default function OffworkFighterPlayPage(){return <OffworkFighterGame/>;}