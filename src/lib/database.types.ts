export interface Database {
  public: {
    Tables: {
      transactions: {
        Row: {
          id: string;
          title: string;
          company: string;
          type: string;
          value: string;
          year: number;
          description: string;
          role: string;
          industry: string;
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['transactions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['transactions']['Insert']>;
      };
      financial_models: {
        Row: {
          id: string;
          title: string;
          description: string;
          category: string;
          google_sheets_url: string;
          thumbnail_url: string | null;
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['financial_models']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['financial_models']['Insert']>;
      };
      presentations: {
        Row: {
          id: string;
          title: string;
          industry: string;
          description: string;
          pdf_url: string;
          thumbnail_url: string | null;
          date: string;
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['presentations']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['presentations']['Insert']>;
      };
    };
  };
}

export type Transaction = Database['public']['Tables']['transactions']['Row'];
export type FinancialModel = Database['public']['Tables']['financial_models']['Row'];
export type Presentation = Database['public']['Tables']['presentations']['Row'];
