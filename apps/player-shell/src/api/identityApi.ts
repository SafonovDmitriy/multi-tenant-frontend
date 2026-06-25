import type { LoginCredentials, AuthResponse } from "./types";

export interface IdentityApi {
    login(credentials: LoginCredentials): Promise<AuthResponse>;
}

import { mockLogin } from "./mocks/identityMock";

export const identityApi: IdentityApi = {
    login: (credentials) => mockLogin(credentials.email, credentials.password),
};