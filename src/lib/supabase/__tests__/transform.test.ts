import { describe, it, expect } from "vitest";
import { transformUser } from "../transform";
import type { User } from "@supabase/supabase-js";

describe("transformUser", () => {
  it("should return null when user is null", () => {
    const result = transformUser(null);
    expect(result).toBeNull();
  });

  it("should transform User to AuthUser with all fields", () => {
    const mockUser = {
      id: "user-123",
      email: "test@example.com",
      user_metadata: {
        full_name: "Test User",
        avatar_url: "https://example.com/avatar.jpg",
      },
    } as User;

    const result = transformUser(mockUser);

    expect(result).toEqual({
      id: "user-123",
      email: "test@example.com",
      name: "Test User",
      avatarUrl: "https://example.com/avatar.jpg",
    });
  });

  it("should handle user with name instead of full_name", () => {
    const mockUser = {
      id: "user-456",
      email: "test2@example.com",
      user_metadata: {
        name: "Another User",
        avatar_url: "https://example.com/avatar2.jpg",
      },
    } as User;

    const result = transformUser(mockUser);

    expect(result).toEqual({
      id: "user-456",
      email: "test2@example.com",
      name: "Another User",
      avatarUrl: "https://example.com/avatar2.jpg",
    });
  });

  it("should handle user with missing metadata", () => {
    const mockUser = {
      id: "user-789",
      email: "minimal@example.com",
      user_metadata: {},
    } as User;

    const result = transformUser(mockUser);

    expect(result).toEqual({
      id: "user-789",
      email: "minimal@example.com",
      name: undefined,
      avatarUrl: undefined,
    });
  });

  it("should handle user with undefined email", () => {
    const mockUser = {
      id: "user-000",
      email: undefined,
      user_metadata: {
        full_name: "No Email User",
      },
    } as unknown as User;

    const result = transformUser(mockUser);

    expect(result).toEqual({
      id: "user-000",
      email: undefined,
      name: "No Email User",
      avatarUrl: undefined,
    });
  });
});
