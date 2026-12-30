export default async function handler(req, res) {
  const { origin, dest, date } = req.query;
  const token = process.env.TRAVELPAYOUTS_TOKEN;

  if (!token) {
    return res.status(500).json({ error: "Missing TRAVELPAYOUTS_TOKEN" });
  }

  const departureAt = date ? date.slice(0, 10) : "";
  const url = `https://api.travelpayouts.com/aviasales/v3/prices_for_dates?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&departure_at=${encodeURIComponent(departureAt)}&one_way=true&currency=INR&token=${token}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch flights" });
  }
}
