describe("nextUser", () => {
  const mockUsers = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  const mockGame = {
    users: mockUsers,
  };

  const createNextUserFunction = (user: any, game: any) => {
    return () => {
      if (user) {
        const indexOfCurrentUser = game.users.indexOf(user);
        const indexOfNextUser =
          game.users.length === indexOfCurrentUser + 1
            ? 0
            : indexOfCurrentUser + 1;
        const nextUser = game.users[indexOfNextUser];
        return nextUser;
      }
    };
  };

  it("should return next user in array", () => {
    const user = mockUsers[0];
    const nextUser = createNextUserFunction(user, mockGame)();
    expect(nextUser).toEqual(mockUsers[1]);
  });

  it("should return first if user was last", () => {
    const user = mockUsers[2];
    const nextUser = createNextUserFunction(user, mockGame)();
    expect(nextUser).toEqual(mockUsers[0]);
  });

  it("return undefined if user didnt exist", () => {
    const nextUser = createNextUserFunction(null, mockGame)();
    expect(nextUser).toBeUndefined();
  });
});
