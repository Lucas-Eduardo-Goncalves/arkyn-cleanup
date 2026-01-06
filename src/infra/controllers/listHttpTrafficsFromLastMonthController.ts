import { ListHttpTrafficsFromLastMonthUseCase } from "../../app/useCases/listHttpTrafficsFromLastMonthUseCase";

class ListHttpTrafficsFromLastMonthController {
  constructor(
    private listHttpTrafficsFromLastMonthUseCase: ListHttpTrafficsFromLastMonthUseCase
  ) {}

  async handle() {
    await this.listHttpTrafficsFromLastMonthUseCase.execute();
  }
}

export { ListHttpTrafficsFromLastMonthController };
