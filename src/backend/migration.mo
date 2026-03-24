import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";

module {
  // Old types
  type UserId = Principal.Principal;
  type Timestamp = Time.Time;
  type OldMessage = {
    author : UserId;
    authorName : Text;
    email : Text;
    text : Text;
    timestamp : Timestamp;
  };

  type OldActor = {
    ownerEmail : Text;
    ownerUsername : Text;
    messages : Map.Map<Nat, OldMessage>;
    nextMessageId : Nat;
    accessControlState : AccessControl.AccessControlState;
  };

  type NewActor = {
    messages : Map.Map<Nat, OldMessage>;
    nextMessageId : Nat;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : NewActor {
    let newMessages = old.messages.map<Nat, OldMessage, OldMessage>(
      func(_id, message) { message },
    );
    {
      messages = newMessages;
      nextMessageId = old.nextMessageId;
      accessControlState = old.accessControlState;
    };
  };
};
