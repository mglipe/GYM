import type { InterfaceUserRepository } from "@/repositories/interface-user-repository.ts";
import type { User } from "prisma/generate/prisma/index.js";
import { ResourceNotFoundError } from "./errors/resource-not-found-error.ts";

interface getUserProfileServicesRequest {
  userId: string;
}

interface getUserProfileServicesResponse {
  user: User;
}

export class GetUserProfileServices {
  constructor(private userRepository: InterfaceUserRepository) {}

  async execute({
    userId,
  }: getUserProfileServicesRequest): Promise<getUserProfileServicesResponse> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new ResourceNotFoundError();
    }

    return {
      user,
    };
  }
}
