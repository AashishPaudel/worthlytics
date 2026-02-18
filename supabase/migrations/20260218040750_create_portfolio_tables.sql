/*
  # Investment Banking Portfolio Schema

  ## Overview
  Creates tables to store investment banking portfolio data for Worthlytics:
  - Transaction experience records
  - Financial modeling projects
  - Industry presentation materials

  ## New Tables
  
  ### `transactions`
  Stores transaction experience items (M&A deals, capital raises, etc.)
  - `id` (uuid, primary key)
  - `title` (text) - Deal/transaction name
  - `company` (text) - Company involved
  - `type` (text) - Transaction type (M&A, IPO, Debt Financing, etc.)
  - `value` (text) - Deal value (e.g., "$500M")
  - `year` (integer) - Year completed
  - `description` (text) - Brief description
  - `role` (text) - Role in transaction
  - `industry` (text) - Industry sector
  - `display_order` (integer) - Sort order
  - `created_at` (timestamptz)

  ### `financial_models`
  Stores financial modeling projects with Google Sheets embeds
  - `id` (uuid, primary key)
  - `title` (text) - Model name
  - `description` (text) - Model description
  - `category` (text) - Model category (DCF, LBO, M&A, etc.)
  - `google_sheets_url` (text) - Google Sheets embed URL
  - `thumbnail_url` (text, optional) - Preview image
  - `display_order` (integer)
  - `created_at` (timestamptz)

  ### `presentations`
  Stores industry presentation materials with PDF embeds
  - `id` (uuid, primary key)
  - `title` (text) - Presentation title
  - `industry` (text) - Industry focus
  - `description` (text) - Brief description
  - `pdf_url` (text) - PDF file URL or embed URL
  - `thumbnail_url` (text, optional) - Preview image
  - `date` (date) - Presentation date
  - `display_order` (integer)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Allow public read access for portfolio display
  - Restrict write operations (admin only in future)
*/

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text NOT NULL,
  type text NOT NULL,
  value text NOT NULL,
  year integer NOT NULL,
  description text NOT NULL,
  role text NOT NULL,
  industry text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create financial_models table
CREATE TABLE IF NOT EXISTS financial_models (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  google_sheets_url text NOT NULL,
  thumbnail_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create presentations table
CREATE TABLE IF NOT EXISTS presentations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  industry text NOT NULL,
  description text NOT NULL,
  pdf_url text NOT NULL,
  thumbnail_url text,
  date date NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE presentations ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to transactions"
  ON transactions FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to financial_models"
  ON financial_models FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to presentations"
  ON presentations FOR SELECT
  TO anon
  USING (true);

-- Insert sample data for transactions
INSERT INTO transactions (title, company, type, value, year, description, role, industry, display_order) VALUES
('Strategic Acquisition Advisory', 'TechVentures Inc.', 'M&A Advisory', '$750M', 2024, 'Advised on cross-border acquisition of enterprise software provider', 'Lead Advisor', 'Technology', 1),
('IPO Underwriting', 'HealthCore Systems', 'Initial Public Offering', '$1.2B', 2024, 'Joint bookrunner for healthcare technology IPO', 'Joint Bookrunner', 'Healthcare', 2),
('Senior Notes Offering', 'Manufacturing Global Ltd.', 'Debt Financing', '$500M', 2023, 'Structured and placed senior unsecured notes', 'Sole Bookrunner', 'Industrials', 3),
('Merger Advisory', 'Financial Services Co.', 'M&A Advisory', '$2.1B', 2023, 'Advised on merger of equals transaction', 'Financial Advisor', 'Financial Services', 4);

-- Insert sample data for financial_models
INSERT INTO financial_models (title, description, category, google_sheets_url, display_order) VALUES
('Leveraged Buyout Model', 'Comprehensive LBO model with multiple exit scenarios and sensitivity analysis', 'LBO Analysis', 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQexample1/pubhtml?widget=true&headers=false', 1),
('DCF Valuation Model', 'Discounted cash flow analysis with WACC calculation and terminal value scenarios', 'Valuation', 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQexample2/pubhtml?widget=true&headers=false', 2),
('M&A Accretion/Dilution', 'Merger model analyzing EPS impact and synergy assumptions', 'M&A Analysis', 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQexample3/pubhtml?widget=true&headers=false', 3);

-- Insert sample data for presentations
INSERT INTO presentations (title, industry, description, pdf_url, date, display_order) VALUES
('Healthcare Technology Sector Overview', 'Healthcare', 'Comprehensive analysis of healthcare technology market trends and key players', 'https://example.com/presentations/healthcare-tech.pdf', '2024-01-15', 1),
('Renewable Energy Investment Thesis', 'Energy', 'Investment opportunities in renewable energy infrastructure and technology', 'https://example.com/presentations/renewable-energy.pdf', '2023-11-20', 2),
('Fintech Disruption Analysis', 'Financial Services', 'Market analysis of fintech innovation and traditional banking evolution', 'https://example.com/presentations/fintech-analysis.pdf', '2023-09-10', 3);