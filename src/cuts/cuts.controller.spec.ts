import { Test, TestingModule } from '@nestjs/testing';
import { CutsController } from './cuts.controller';
import { CutsService } from './cuts.service';

describe('CutsController', () => {
  let controller: CutsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CutsController],
      providers: [CutsService],
    }).compile();

    controller = module.get<CutsController>(CutsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
