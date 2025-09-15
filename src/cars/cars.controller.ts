import { Controller, Get, Param, Req } from "@nestjs/common";

@Controller("cars")
export class CarsController {
  private readonly cars = ["Toyota", "Ford", "Chevrolet"];

  @Get("/")
  getAllCars() {
    return this.cars;
  }

  @Get("/:id")
  getCarById(@Param("id") id: string, @Req() req: Request) {
    console.log(req.headers);
    return this.cars[Number(id)];
  }
}
