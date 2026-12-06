import { readFileSync, writeFileSync } from 'node:fs';

// The owning application contract is snapshotted, never reconstructed here.
const source = 'verification/api-sources/mcp.json';
const contract = JSON.parse(readFileSync(source, 'utf8'));
if (contract.contract_version !== '5.0.0')
  throw Error('Expected reviewed native v5 MCP contract');
writeFileSync('docs/public/specifications/mcp-tools.json',
  JSON.stringify(contract, null, 2) + '\n');
console.log('Copied exact reviewed MCP contract: ' + contract.tools.length +
  ' tools, including explicitly labelled proposals');
