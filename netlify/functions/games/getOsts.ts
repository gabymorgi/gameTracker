import { CustomHandler } from "../../types";

const ostsHandler: CustomHandler<"games/getOsts"> = async (prisma) => {
  const games = await prisma.game.findMany({
    where: {
      AND: [{ ost: { not: null } }, { ost: { not: "" } }],
    },
    orderBy: [{ mark: "desc" }, { id: "asc" }],
    select: {
      id: true,
      name: true,
      imageUrl: true,
      ost: true,
    },
  });

  return games as { id: string; name: string; imageUrl: string; ost: string }[];
};

export default {
  path: "getOsts",
  handler: ostsHandler,
  needsAuth: false,
};
