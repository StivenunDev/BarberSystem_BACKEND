import { Test, TestingModule } from '@nestjs/testing';
import { CutsService } from './cuts.service';

describe('CutsService', () => {
  let service: CutsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CutsService],
    }).compile();

    service = module.get<CutsService>(CutsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
