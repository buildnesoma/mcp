import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createWorkGraph, readyTasks, routeReadyTasks } from "@nesoma/work-graph";

const task=z.object({id:z.string().min(1).max(100),capability:z.string().min(1).max(100),
 units:z.number().int().nonnegative().max(1000000),dependsOn:z.array(z.string()).max(100).optional()});
const workflow=z.object({goal:z.string().min(1).max(1000),budget:z.number().int().nonnegative().max(1000000),tasks:z.array(task).min(1).max(100)});
const completed=z.array(z.string()).max(100).optional();
const agent=z.object({id:z.string().min(1).max(100),capabilities:z.array(z.string()).max(100)});
const ok=data=>({content:[{type:"text",text:JSON.stringify(data,null,2)}]});
const safe=fn=>async input=>{try{return ok(fn(input));}catch(error){return {isError:true,content:[{type:"text",text:String(error.message)}]}}};

export function createServer(){
 const server=new McpServer({name:"nesoma-work-graph",version:"0.1.0"});
 const readOnly={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
 server.registerTool("validate_work_graph",{description:"Validate a supplied task graph and abstract budget. Does not execute agents.",inputSchema:{workflow},annotations:readOnly},safe(({workflow})=>createWorkGraph(workflow)));
 server.registerTool("ready_tasks",{description:"List tasks whose declared dependencies are satisfied.",inputSchema:{workflow,completed},annotations:readOnly},safe(({workflow,completed})=>readyTasks(createWorkGraph(workflow),completed)));
 server.registerTool("route_capabilities",{description:"Match ready tasks with declared agent capabilities. No remote discovery or execution.",inputSchema:{workflow,completed,agents:z.array(agent).max(100)},annotations:readOnly},safe(({workflow,completed,agents})=>routeReadyTasks(createWorkGraph(workflow),agents,completed)));
 return server;
}
