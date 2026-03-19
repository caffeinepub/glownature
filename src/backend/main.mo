import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import List "mo:core/List";

actor {
  type ProductCategory = { #faceWash; #serum; #moisturizer; #sunscreen };
  type SkinType = { #oily; #dry; #sensitive; #all };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    rating : Float;
    category : ProductCategory;
    skinType : SkinType;
    imageUrl : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type ContactForm = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let products = Map.empty<Nat, Product>();
  let carts = Map.empty<Text, List.List<CartItem>>();
  let contacts = Map.empty<Text, ContactForm>();
  let newsletterSubscribers = List.empty<Text>();

  public shared ({ caller }) func addProduct(
    id : Nat,
    name : Text,
    description : Text,
    price : Float,
    rating : Float,
    category : ProductCategory,
    skinType : SkinType,
    imageUrl : Text,
  ) : async () {
    let product : Product = {
      id;
      name;
      description;
      price;
      rating;
      category;
      skinType;
      imageUrl;
    };
    products.add(id, product);
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public shared ({ caller }) func addToCart(sessionId : Text, productId : Nat, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity cannot be zero") };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?_) {
        let currentCart = switch (carts.get(sessionId)) {
          case (null) { List.empty<CartItem>() };
          case (?cart) { cart };
        };
        currentCart.add({ productId; quantity });
        carts.add(sessionId, currentCart);
      };
    };
  };

  public query ({ caller }) func getCart(sessionId : Text) : async [CartItem] {
    switch (carts.get(sessionId)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let contact : ContactForm = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contacts.add(email, contact);
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async () {
    newsletterSubscribers.add(email);
  };

  system func preupgrade() : () {
    let initialProducts = [
      {
        id = 1;
        name = "Gentle Glow Face Wash";
        description = "A mild cleanser for daily use";
        price = 12.99;
        rating = 4.5;
        category = #faceWash;
        skinType = #all;
        imageUrl = "https://example.com/facewash.jpg";
      },
      {
        id = 2;
        name = "Hydration Serum";
        description = "Boosts skin's moisture levels";
        price = 24.99;
        rating = 4.7;
        category = #serum;
        skinType = #dry;
        imageUrl = "https://example.com/serum.jpg";
      },
      {
        id = 3;
        name = "Lightweight Moisturizer";
        description = "Non-greasy formula for oily skin";
        price = 18.99;
        rating = 4.3;
        category = #moisturizer;
        skinType = #oily;
        imageUrl = "https://example.com/moisturizer.jpg";
      },
      {
        id = 4;
        name = "SPF 50 Sunscreen";
        description = "Broad spectrum sun protection";
        price = 15.99;
        rating = 4.8;
        category = #sunscreen;
        skinType = #all;
        imageUrl = "https://example.com/sunscreen.jpg";
      },
      {
        id = 5;
        name = "Calming Cleanser";
        description = "Soothes sensitive skin";
        price = 13.99;
        rating = 4.6;
        category = #faceWash;
        skinType = #sensitive;
        imageUrl = "https://example.com/calming-cleanser.jpg";
      },
      {
        id = 6;
        name = "Vitamin C Serum";
        description = "Brightens and evens skin tone";
        price = 27.99;
        rating = 4.9;
        category = #serum;
        skinType = #all;
        imageUrl = "https://example.com/vitamin-c-serum.jpg";
      },
      {
        id = 7;
        name = "Rich Moisturizer";
        description = "Deep hydration for dry skin";
        price = 22.99;
        rating = 4.7;
        category = #moisturizer;
        skinType = #dry;
        imageUrl = "https://example.com/rich-moisturizer.jpg";
      },
      {
        id = 8;
        name = "Tinted Sunscreen";
        description = "Sun protection with a touch of color";
        price = 16.99;
        rating = 4.4;
        category = #sunscreen;
        skinType = #oily;
        imageUrl = "https://example.com/tinted-sunscreen.jpg";
      },
    ];

    for (product in initialProducts.values()) {
      products.add(product.id, product);
    };
  };
};
