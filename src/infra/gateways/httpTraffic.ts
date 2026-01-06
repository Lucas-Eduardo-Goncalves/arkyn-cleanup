import { HttpTrafficGatewayDTO } from "../../domain/gateways/httpTraffic";
import { microStore } from "../http/microAuth";

class HttpTrafficGateway implements HttpTrafficGatewayDTO {
  async listHttpTrafficsFromLastMonth(): Promise<string[]> {
    const apiResponse = await microStore.get("/http-traffic/last-month");
    const response = apiResponse.response;

    if (!Array.isArray(response)) {
      throw new Error("Invalid response from microservice");
    }

    if (response.some((item) => typeof item !== "string")) {
      throw new Error("Invalid response from microservice");
    }

    return response as string[];
  }
}

export { HttpTrafficGateway };
