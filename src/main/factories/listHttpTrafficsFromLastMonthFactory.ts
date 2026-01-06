import { ListHttpTrafficsFromLastMonthUseCase } from "../../app/useCases/listHttpTrafficsFromLastMonthUseCase";
import { ListHttpTrafficsFromLastMonthController } from "../../infra/controllers/listHttpTrafficsFromLastMonthController";
import { HttpTrafficGateway } from "../../infra/gateways/httpTraffic";

const httpTrafficGateway = new HttpTrafficGateway();

const listHttpTrafficsFromLastMonthUseCase =
  new ListHttpTrafficsFromLastMonthUseCase(httpTrafficGateway);

const listHttpTrafficsFromLastMonthController =
  new ListHttpTrafficsFromLastMonthController(
    listHttpTrafficsFromLastMonthUseCase
  );

const listHttpTrafficsFromLastMonth = {
  handle: listHttpTrafficsFromLastMonthController.handle.bind(
    listHttpTrafficsFromLastMonthController
  ),
};

export { listHttpTrafficsFromLastMonth };
