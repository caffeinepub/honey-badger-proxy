import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Migration "migration";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Intialize messages to allow for migration from toggle feature
(with migration = Migration.run)
actor {
  // Types
  type Timestamp = Time.Time;
  type UserId = Principal;
  let maxMessages = 200;

  type Email = Text;
  let ownerEmail : Email = "s1057509@student.knoxschools.org";
  let ownerUsername : Text = "xXHoneyBadgerXx";

  public type Profile = {
    username : Text;
    displayName : Text;
    email : Email;
  };

  public type Message = {
    author : UserId;
    email : Email;
    authorName : Text;
    text : Text;
    timestamp : Timestamp;
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      switch (Text.compare(profile1.username, profile2.username)) {
        case (#equal) { Text.compare(profile1.displayName, profile2.displayName) };
        case (order) { order };
      };
    };
  };

  // Sort ascending so oldest messages appear first (newest at bottom)
  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      Int.compare(message1.timestamp, message2.timestamp);
    };
  };

  // State
  let profiles = Map.empty<UserId, Profile>();
  let messages = Map.empty<Nat, Message>();
  var nextMessageId = 0;

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Unauthenticated chat (works without Internet Identity - bypasses Linewize blocks)
  public shared ({ caller }) func sendMessageAnon(username : Text, text : Text) : async () {
    if (Text.equal(username, "")) { Runtime.trap("Username cannot be empty") };
    if (Text.equal(text, "")) { Runtime.trap("Message cannot be empty") };
    let message = {
      author = caller;
      authorName = username;
      email = "";
      text;
      timestamp = Time.now();
    };
    messages.add(nextMessageId, message);
    nextMessageId += 1;
    trimMessagesIfNeeded();
  };

  // Public API (kept for backward compat)
  public shared ({ caller }) func register(username : Text, email : Email) : async () {
    if (Text.equal(username, "")) { Runtime.trap("Username cannot be empty") };
    if (Text.equal(email, "")) { Runtime.trap("Email cannot be empty") };
    if (isRegisteredInternal(caller)) { Runtime.trap("User already exists") };
    let profile = {
      username;
      displayName = username;
      email;
    };
    profiles.add(caller, profile);
    AccessControl.assignRole(accessControlState, caller, caller, #user);
  };

  public shared ({ caller }) func sendMessage(text : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can send messages");
    };
    if (Text.equal(text, "")) { Runtime.trap("Message cannot be empty") };
    let myProfile = switch (profiles.get(caller)) {
      case (null) { Runtime.trap("Profile does not exist") };
      case (?profile) { profile };
    };
    let message = {
      author = caller;
      authorName = myProfile.displayName;
      email = myProfile.email;
      text;
      timestamp = Time.now();
    };
    messages.add(nextMessageId, message);
    nextMessageId += 1;
    trimMessagesIfNeeded();
  };

  public query func getMessages() : async [Message] {
    messages.values().toArray().sort();
  };

  public shared ({ caller }) func setDisplayName(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can set display name");
    };
    if (Text.equal(name, "")) { Runtime.trap("Display name cannot be empty") };
    let profile = switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile };
    };
    let updatedProfile = {
      username = profile.username;
      email = profile.email;
      displayName = name;
    };
    profiles.add(caller, updatedProfile);
  };

  public query ({ caller }) func getMyProfile() : async Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can view their profile");
    };
    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("You are not registered!") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func isRegistered() : async Bool {
    profiles.containsKey(caller);
  };

  public query ({ caller }) func getProfileByUserId(userId : UserId) : async Profile {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (profiles.get(userId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    profiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Profile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?Profile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(user);
  };

  func isRegisteredInternal(userId : UserId) : Bool {
    profiles.containsKey(userId);
  };

  func trimMessagesIfNeeded() {
    if (messages.size() > maxMessages) {
      Nat.range(0, nextMessageId - maxMessages).forEach(func(id) { messages.remove(id) });
    };
  };
};
