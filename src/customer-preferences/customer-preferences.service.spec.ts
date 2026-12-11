import { Test, TestingModule } from '@nestjs/testing';
import { CustomerPreferencesService } from './customer-preferences.service';

describe('CustomerPreferencesService', () => {
  let service: CustomerPreferencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomerPreferencesService],
    }).compile();

    service = module.get<CustomerPreferencesService>(CustomerPreferencesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
