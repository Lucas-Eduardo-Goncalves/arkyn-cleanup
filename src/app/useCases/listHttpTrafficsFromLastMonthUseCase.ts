import { HttpTrafficGatewayDTO } from "../../domain/gateways/httpTraffic";
import { QueueService } from "../../infra/services/queueService";

class ListHttpTrafficsFromLastMonthUseCase {
  constructor(private httpTrafficGateway: HttpTrafficGatewayDTO) {}

  async execute() {
    const httpTraffics =
      await this.httpTrafficGateway.listHttpTrafficsFromLastMonth();

    httpTraffics.map((httpTrafficId) => {
      QueueService.sendMessage(httpTrafficId);
    });

    return;
  }
}

export { ListHttpTrafficsFromLastMonthUseCase };
