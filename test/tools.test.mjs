import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../src/server.mjs";
test("MCP client lists and calls real read-only tools",async()=>{
 const server=createServer();const client=new Client({name:"nesoma-tests",version:"1.0.0"});
 const [clientTransport,serverTransport]=InMemoryTransport.createLinkedPair();
 await server.connect(serverTransport);await client.connect(clientTransport);
 try{
  const {tools}=await client.listTools();assert.deepEqual(tools.map(t=>t.name).sort(),["ready_tasks","route_capabilities","validate_work_graph"]);
  const workflow={goal:"Test",budget:10,tasks:[{id:"one",capability:"research",units:4},{id:"two",capability:"write",units:6,dependsOn:["one"]}]};
  const valid=await client.callTool({name:"validate_work_graph",arguments:{workflow}});assert.equal(JSON.parse(valid.content[0].text).allocated,10);
  const ready=await client.callTool({name:"ready_tasks",arguments:{workflow,completed:["one"]}});assert.equal(JSON.parse(ready.content[0].text)[0].id,"two");
  const route=await client.callTool({name:"route_capabilities",arguments:{workflow,agents:[{id:"r",capabilities:["research"]}]}});assert.deepEqual(JSON.parse(route.content[0].text)[0].candidates,["r"]);
  const bad=await client.callTool({name:"validate_work_graph",arguments:{workflow:{...workflow,budget:1}}});assert.equal(bad.isError,true);
 }finally{await client.close();await server.close();}
});
