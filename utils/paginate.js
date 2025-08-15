module.exports = function paginate(query, {page=1, limit=20}){
  page = Math.max(1, parseInt(page));
  limit = Math.min(100, parseInt(limit));
  const skip = (page-1)*limit;
  return query.skip(skip).limit(limit);
};
