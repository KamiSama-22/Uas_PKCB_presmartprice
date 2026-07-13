import { useEffect, useState } from "react";
import api from "../services/api";

export default function ModelInfo(){

const [info,setInfo]=useState<any>(null);

useEffect(()=>{

api.get("/model-info").then(res=>setInfo(res.data));

},[]);

if(!info) return null;

return(

<div className="bg-white rounded-2xl shadow-lg p-6 mt-6">

<h2 className="text-xl font-semibold mb-4">

Model Information

</h2>

<div className="space-y-2 text-sm">

<p><b>Algorithm:</b> {info.algorithm}</p>

<p><b>Dataset:</b> {info.dataset}</p>

<p><b>Features:</b> {info.features}</p>

<p><b>Version:</b> {info.version}</p>

</div>

</div>

);

}