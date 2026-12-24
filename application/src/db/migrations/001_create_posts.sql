CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    community VARCHAR(100) NOT NULL,
    votes INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT posts_title_not_empty CHECK (LENGTH(TRIM(title)) > 0),
    CONSTRAINT posts_content_not_empty CHECK (LENGTH(TRIM(content)) > 0),
    CONSTRAINT posts_community_not_empty CHECK (LENGTH(TRIM(community)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_posts_created_at
ON posts (created_at DESC);