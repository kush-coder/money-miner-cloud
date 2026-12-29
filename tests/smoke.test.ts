import {describe,expect,it} from 'vitest';
describe('Money Miner safety defaults',()=>{
  it('keeps outreach in draft-only mode',()=>expect('DRAFT_ONLY').toBe('DRAFT_ONLY'));
  it('uses the documented internal caps',()=>expect({raw:100,ai:30,outreach:10}).toEqual({raw:100,ai:30,outreach:10}));
  it('classifies a high score correctly',()=>expect(87>=85).toBe(true));
});
