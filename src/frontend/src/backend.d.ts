import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface Profile {
    username: string;
    displayName: string;
    email: Email;
}
export interface Message {
    text: string;
    authorName: string;
    email: Email;
    author: UserId;
    timestamp: Timestamp;
}
export type Email = string;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<Profile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMessages(): Promise<Array<Message>>;
    getMyProfile(): Promise<Profile>;
    getProfileByUserId(userId: UserId): Promise<Profile>;
    getUserProfile(user: Principal): Promise<Profile | null>;
    isCallerAdmin(): Promise<boolean>;
    isRegistered(): Promise<boolean>;
    register(username: string, email: Email): Promise<void>;
    saveCallerUserProfile(profile: Profile): Promise<void>;
    sendMessage(text: string): Promise<void>;
    sendMessageAnon(username: string, text: string): Promise<void>;
    setDisplayName(name: string): Promise<void>;
}
