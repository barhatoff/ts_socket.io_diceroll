describe("games controller get method", () => {
  const mockGames = [
    { id: 1, game_stats: { finished: false, startedAt: 1754333251757 } },
    { id: 2, game_stats: { finished: false, startedAt: 1754333251756 } },
    { id: 3, game_stats: { finished: false, startedAt: undefined } },
  ];

  const expectedResult = {
    notStarted_games: [
      { id: 3, game_stats: { finished: false, startedAt: undefined } },
    ],
    started_games: [
      { id: 1, game_stats: { finished: false, startedAt: 1754333251757 } },
      { id: 2, game_stats: { finished: false, startedAt: 1754333251756 } },
    ],
  };
  // games.controller.ts
  const getGamesMockFunction = (games: any[]) => {
    const notStarted_games = games.filter(
      (game) => game.game_stats?.startedAt === undefined
    );
    const started_games = games.filter(
      (game) => game.game_stats?.startedAt !== undefined
    );

    return { notStarted_games, started_games };
  };

  it("should return object with 2 keys", () => {
    const result = getGamesMockFunction(mockGames);
    expect(result).toEqual(expectedResult);
  });
});
