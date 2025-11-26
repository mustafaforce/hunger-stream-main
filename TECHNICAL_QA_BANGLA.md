# Hunger Stream - প্রজেক্ট Q&A (বাংলা)

## 📋 সূচিপত্র
1. [প্রজেক্ট ওভারভিউ](#প্রজেক্ট-ওভারভিউ)
2. [টেকনোলজি স্ট্যাক](#টেকনোলজি-স্ট্যাক)
3. [ডাটাবেস আর্কিটেকচার](#ডাটাবেস-আর্কিটেকচার)
4. [অথেন্টিকেশন সিস্টেম](#অথেন্টিকেশন-সিস্টেম)
5. [ডাটা ফেচিং এবং স্টেট ম্যানেজমেন্ট](#ডাটা-ফেচিং-এবং-স্টেট-ম্যানেজমেন্ট)
6. [রিয়েল-টাইম ফিচার](#রিয়েল-টাইম-ফিচার)
7. [অর্ডার ম্যানেজমেন্ট সিস্টেম](#অর্ডার-ম্যানেজমেন্ট-সিস্টেম)
8. [সিকিউরিটি এবং RLS](#সিকিউরিটি-এবং-rls)

---

## প্রজেক্ট ওভারভিউ

### ১. এই প্রজেক্টটা কী?
**উত্তর:** Hunger Stream হলো একটি ফুল-স্ট্যাক ফুড ডেলিভারি ওয়েব অ্যাপ্লিকেশন। এটা মূলত তিন ধরনের ইউজারের জন্য:
- **কাস্টমার**: যারা খাবার অর্ডার করবে
- **রেস্টুরেন্ট ওনার**: যারা তাদের রেস্টুরেন্ট ম্যানেজ করবে, মেনু যুক্ত করবে, অর্ডার রিসিভ করবে
- **এডমিন**: যারা পুরো সিস্টেম মনিটর করবে

### ২. এই প্রজেক্টের মূল ফিচারগুলো কী কী?
**উত্তর:**
- ✅ ইউজার রেজিস্ট্রেশন এবং লগইন (কাস্টমার/রেস্টুরেন্ট ওনার)
- ✅ রেস্টুরেন্ট ব্রাউজিং এবং সার্চ
- ✅ মেনু আইটেম দেখা এবং কার্টে যুক্ত করা
- ✅ অর্ডার প্লেসমেন্ট এবং ট্র্যাকিং
- ✅ রিয়েল-টাইম অর্ডার স্ট্যাটাস আপডেট
- ✅ রেস্টুরেন্ট ড্যাশবোর্ড (মেনু ম্যানেজমেন্ট, অর্ডার ম্যানেজমেন্ট)
- ✅ রিভিউ এবং রেটিং সিস্টেম
- ✅ পেমেন্ট ইন্টিগ্রেশন (COD, Card, Wallet)

---

## টেকনোলজি স্ট্যাক

### ৩. ফ্রন্টএন্ডে কী কী টেকনোলজি ব্যবহার করা হয়েছে?
**উত্তর:**
- **React 18.3.1**: UI তৈরির জন্য মূল লাইব্রেরি
- **TypeScript**: টাইপ সেফটির জন্য
- **Vite**: ফাস্ট বিল্ড টুল এবং ডেভেলপমেন্ট সার্ভার
- **React Router DOM**: পেজ নেভিগেশনের জন্য
- **Tailwind CSS**: স্টাইলিংয়ের জন্য ইউটিলিটি-ফার্স্ট CSS ফ্রেমওয়ার্ক
- **shadcn/ui**: প্রি-বিল্ট UI কম্পোনেন্ট (Radix UI এর উপর বেসড)

### ৪. ব্যাকএন্ড/ডাটাবেসে কী ব্যবহার করা হয়েছে?
**উত্তর:**
- **Supabase**: Backend-as-a-Service (BaaS)
  - PostgreSQL ডাটাবেস
  - অথেন্টিকেশন সিস্টেম
  - রিয়েল-টাইম সাবস্ক্রিপশন
  - Row Level Security (RLS)
  - স্টোরেজ (ইমেজ আপলোডের জন্য)

### ৫. স্টেট ম্যানেজমেন্টের জন্য কী ব্যবহার করা হয়েছে?
**উত্তর:**
- **React Context API**: অথেন্টিকেশন স্টেট এবং কার্ট স্টেট ম্যানেজ করার জন্য
- **TanStack Query (React Query)**: সার্ভার স্টেট ম্যানেজমেন্ট, ক্যাশিং এবং ডাটা ফেচিংয়ের জন্য
- **React Hooks (useState, useEffect)**: লোকাল কম্পোনেন্ট স্টেট ম্যানেজমেন্টের জন্য

### ৬. ফর্ম ভ্যালিডেশন কীভাবে করা হয়েছে?
**উত্তর:**
- **React Hook Form**: ফর্ম স্টেট ম্যানেজমেন্টের জন্য
- **Zod**: স্কিমা ভ্যালিডেশনের জন্য (টাইপ-সেফ ভ্যালিডেশন)
- **@hookform/resolvers**: React Hook Form এর সাথে Zod ইন্টিগ্রেট করার জন্য

---

## ডাটাবেস আর্কিটেকচার

### ৭. ডাটাবেসে কতগুলো টেবিল আছে এবং কী কী?
**উত্তর:** মোট ৮টি মূল টেবিল আছে:

1. **profiles**: ইউজার প্রোফাইল ইনফরমেশন
2. **restaurants**: রেস্টুরেন্টের তথ্য
3. **menu_categories**: মেনু ক্যাটাগরি (যেমন: Appetizers, Main Course)
4. **menu_items**: মেনু আইটেম (খাবারের তালিকা)
5. **orders**: অর্ডার ইনফরমেশন
6. **order_items**: অর্ডারের মধ্যে কোন কোন আইটেম আছে
7. **reviews**: রেস্টুরেন্ট রিভিউ এবং রেটিং
8. **notification_templates**: নোটিফিকেশন টেমপ্লেট
9. **audit_logs**: সিস্টেম অডিট লগ

### ৮. profiles টেবিলের স্ট্রাকচার কেমন?
**উত্তর:**
```sql
profiles টেবিল:
- id (UUID): প্রাইমারি কী
- user_id (UUID): Supabase auth.users এর রেফারেন্স
- email (TEXT): ইউজারের ইমেইল
- full_name (TEXT): পূর্ণ নাম
- phone (TEXT): ফোন নম্বর
- role (TEXT): 'customer', 'restaurant', বা 'admin'
- avatar_url (TEXT): প্রোফাইল ছবির URL
- created_at (TIMESTAMP): তৈরির সময়
- updated_at (TIMESTAMP): আপডেটের সময়
```

**বিশেষত্ব:**
- যখন কেউ সাইন আপ করে, একটি ট্রিগার অটোমেটিক্যালি এই টেবিলে এন্ট্রি তৈরি করে
- `user_id` ফিল্ড Supabase Authentication এর সাথে লিঙ্ক করা

### ৯. restaurants টেবিলের স্ট্রাকচার কেমন?
**উত্তর:**
```sql
restaurants টেবিল:
- id (UUID): প্রাইমারি কী
- owner_id (UUID): profiles টেবিলের রেফারেন্স
- name (TEXT): রেস্টুরেন্টের নাম
- description (TEXT): বর্ণনা
- address (TEXT): ঠিকানা
- phone (TEXT): ফোন নম্বর
- cuisine_type (TEXT): খাবারের ধরন (যেমন: Bengali, Chinese)
- rating (DECIMAL): গড় রেটিং
- total_ratings (INTEGER): মোট রেটিং সংখ্যা
- delivery_fee (DECIMAL): ডেলিভারি চার্জ
- minimum_order (DECIMAL): মিনিমাম অর্ডার অ্যামাউন্ট
- delivery_time_min (INTEGER): মিনিমাম ডেলিভারি টাইম (মিনিটে)
- delivery_time_max (INTEGER): ম্যাক্সিমাম ডেলিভারি টাইম
- logo_url (TEXT): লোগো ইমেজ URL
- banner_url (TEXT): ব্যানার ইমেজ URL
- is_active (BOOLEAN): রেস্টুরেন্ট এক্টিভ কিনা
- is_approved (BOOLEAN): এডমিন দ্বারা অনুমোদিত কিনা
- operating_hours (JSONB): অপারেটিং সময়সূচী
- delivery_areas (TEXT[]): ডেলিভারি এরিয়ার লিস্ট
```

### ১০. orders টেবিলের স্ট্রাকচার কেমন?
**উত্তর:**
```sql
orders টেবিল:
- id (UUID): প্রাইমারি কী
- customer_id (UUID): কাস্টমারের প্রোফাইল ID
- restaurant_id (UUID): রেস্টুরেন্টের ID
- order_number (TEXT): ইউনিক অর্ডার নম্বর (অটো-জেনারেটেড)
- status (TEXT): 'pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'
- order_type (TEXT): 'delivery' বা 'pickup'
- delivery_address (TEXT): ডেলিভারি ঠিকানা
- delivery_phone (TEXT): ডেলিভারি ফোন
- subtotal (DECIMAL): সাবটোটাল
- delivery_fee (DECIMAL): ডেলিভারি ফি
- tax_amount (DECIMAL): ট্যাক্স
- total_amount (DECIMAL): মোট টাকা
- payment_method (TEXT): 'cod', 'card', 'wallet'
- payment_status (TEXT): 'pending', 'paid', 'failed', 'refunded'
- notes (TEXT): বিশেষ নির্দেশনা
- estimated_delivery_time (TIMESTAMP): আনুমানিক ডেলিভারি সময়
- delivered_at (TIMESTAMP): ডেলিভার হওয়ার সময়
```

### ১১. ডাটাবেস রিলেশনশিপ কীভাবে কাজ করে?
**উত্তর:**

**One-to-Many রিলেশনশিপ:**
- একজন ইউজার (profile) → অনেকগুলো অর্ডার (orders)
- একটি রেস্টুরেন্ট → অনেকগুলো মেনু আইটেম (menu_items)
- একটি রেস্টুরেন্ট → অনেকগুলো মেনু ক্যাটাগরি (menu_categories)
- একটি অর্ডার → অনেকগুলো অর্ডার আইটেম (order_items)

**Foreign Key Constraints:**
```sql
orders.customer_id → profiles.id (ON DELETE CASCADE)
orders.restaurant_id → restaurants.id (ON DELETE CASCADE)
menu_items.restaurant_id → restaurants.id (ON DELETE CASCADE)
order_items.order_id → orders.id (ON DELETE CASCADE)
```

`ON DELETE CASCADE` মানে হলো যদি প্যারেন্ট রেকর্ড ডিলিট হয়, তাহলে সব চাইল্ড রেকর্ডও অটোমেটিক ডিলিট হবে।

---

## অথেন্টিকেশন সিস্টেম

### ১২. ইউজার রেজিস্ট্রেশন কীভাবে কাজ করে?
**উত্তর:**

**ধাপ ১: ফ্রন্টএন্ড থেকে সাইন আপ রিকোয়েস্ট**
```typescript
// src/hooks/useAuth.tsx
const signUp = async (email, password, metadata) => {
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata  // { full_name: "...", role: "customer" }
    }
  });
}
```

**ধাপ ২: Supabase Authentication**
- Supabase `auth.users` টেবিলে নতুন ইউজার তৈরি করে
- ইমেইল ভেরিফিকেশন লিঙ্ক পাঠায়

**ধাপ ৩: Database Trigger**
```sql
-- handle_new_user() ফাংশন অটোমেটিক্যালি চলে
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

এই ট্রিগার `profiles` টেবিলে নতুন এন্ট্রি তৈরি করে:
```sql
INSERT INTO profiles (user_id, email, full_name, role)
VALUES (NEW.id, NEW.email, metadata.full_name, metadata.role);
```

### ১৩. লগইন সিস্টেম কীভাবে কাজ করে?
**উত্তর:**

**ধাপ ১: সাইন ইন রিকোয়েস্ট**
```typescript
const signIn = async (email, password) => {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
}
```

**ধাপ ২: Session Management**
- Supabase একটি JWT টোকেন তৈরি করে
- টোকেন localStorage এ সেভ হয়
- `persistSession: true` থাকায় ব্রাউজার রিফ্রেশ করলেও লগইন থাকে

**ধাপ ৩: Auth State Listener**
```typescript
supabase.auth.onAuthStateChange(async (event, session) => {
  setUser(session?.user ?? null);
  
  // ইউজার প্রোফাইল ফেচ করা
  if (session?.user) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id)
      .single();
    setProfile(data);
  }
});
```

### ১৪. Role-based Access Control কীভাবে কাজ করে?
**উত্তর:**

**ফ্রন্টএন্ডে:**
```typescript
// useAuth hook থেকে profile পাওয়া
const { profile } = useAuth();

// Role চেক করা
if (profile?.role === 'restaurant') {
  // রেস্টুরেন্ট ওনার ভিউ দেখানো
} else if (profile?.role === 'customer') {
  // কাস্টমার ভিউ দেখানো
}
```

**ব্যাকএন্ডে (RLS Policies):**
```sql
-- শুধুমাত্র রেস্টুরেন্ট ওনার তার নিজের রেস্টুরেন্ট ম্যানেজ করতে পারবে
CREATE POLICY "Restaurant owners can manage their restaurants" 
ON restaurants FOR ALL USING (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = owner_id AND user_id = auth.uid()
  )
);
```

---

## ডাটা ফেচিং এবং স্টেট ম্যানেজমেন্ট

### ১৫. Supabase থেকে ডাটা কীভাবে ফেচ করা হয়?
**উত্তর:**

**সিম্পল Query:**
```typescript
// রেস্টুরেন্ট লিস্ট ফেচ করা
const { data, error } = await supabase
  .from('restaurants')
  .select('*')
  .eq('is_approved', true)
  .eq('is_active', true)
  .order('rating', { ascending: false })
  .limit(3);
```

**Join Query (Related Data):**
```typescript
// অর্ডার এবং তার সাথে রিলেটেড ডাটা ফেচ করা
const { data } = await supabase
  .from('orders')
  .select(`
    *,
    profiles!orders_customer_id_fkey(full_name, phone),
    order_items(
      *,
      menu_items(name)
    )
  `)
  .eq('restaurant_id', restaurantId);
```

এখানে:
- `profiles!orders_customer_id_fkey` → কাস্টমার ইনফো জয়েন করা
- `order_items(...)` → অর্ডার আইটেম জয়েন করা
- `menu_items(name)` → নেস্টেড জয়েন

### ১৬. ডাটা INSERT কীভাবে করা হয়?
**উত্তর:**

**সিঙ্গেল Row Insert:**
```typescript
const { data, error } = await supabase
  .from('restaurants')
  .insert({
    owner_id: profile.id,
    name: "My Restaurant",
    address: "Dhaka",
    phone: "01700000000",
    cuisine_type: "Bengali"
  })
  .select()
  .single();
```

**Multiple Rows Insert:**
```typescript
// অর্ডার প্লেস করার সময় order_items insert
const orderItems = cartItems.map(item => ({
  order_id: orderId,
  menu_item_id: item.id,
  quantity: item.quantity,
  unit_price: item.price,
  total_price: item.price * item.quantity
}));

await supabase
  .from('order_items')
  .insert(orderItems);
```

### ১৭. ডাটা UPDATE কীভাবে করা হয়?
**উত্তর:**

```typescript
// অর্ডার স্ট্যাটাস আপডেট
const { error } = await supabase
  .from('orders')
  .update({ 
    status: 'confirmed',
    updated_at: new Date().toISOString()
  })
  .eq('id', orderId);
```

**Conditional Update:**
```typescript
// শুধুমাত্র নিজের প্রোফাইল আপডেট করা
await supabase
  .from('profiles')
  .update({ full_name: "New Name" })
  .eq('user_id', user.id);  // নিজের ID দিয়ে ফিল্টার
```

### ১৮. Context API কীভাবে ব্যবহার করা হয়েছে?
**উত্তর:**

**AuthContext তৈরি:**
```typescript
// src/hooks/useAuth.tsx
const AuthContext = createContext<AuthContextType>(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  
  // Auth state listener
  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user);
      // প্রোফাইল ফেচ করা
    });
  }, []);
  
  return (
    <AuthContext.Provider value={{ user, profile, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

**ব্যবহার:**
```typescript
// যেকোনো কম্পোনেন্টে
const { user, profile } = useAuth();
```

---

## রিয়েল-টাইম ফিচার

### ১৯. রিয়েল-টাইম অর্ডার আপডেট কীভাবে কাজ করে?
**উত্তর:**

Supabase Realtime ব্যবহার করে WebSocket connection এর মাধ্যমে রিয়েল-টাইম আপডেট পাওয়া যায়।

**কাস্টমারের জন্য (Orders.tsx):**
```typescript
useEffect(() => {
  // WebSocket চ্যানেল তৈরি
  const channel = supabase
    .channel('customer-orders')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',           // শুধু UPDATE ইভেন্ট শুনবে
        schema: 'public',
        table: 'orders',
        filter: `customer_id=eq.${profile.id}`  // শুধু নিজের অর্ডার
      },
      (payload) => {
        // নতুন স্ট্যাটাস পেলে নোটিফিকেশন দেখানো
        const newOrder = payload.new;
        if (newOrder.status === 'confirmed') {
          toast({ title: "Order Confirmed!" });
        }
        // অর্ডার লিস্ট রিফ্রেশ করা
        fetchOrders();
      }
    )
    .subscribe();
  
  // Cleanup
  return () => supabase.removeChannel(channel);
}, [profile.id]);
```

**রেস্টুরেন্ট ওনারের জন্য (RestaurantDashboard.tsx):**
```typescript
const channel = supabase
  .channel('restaurant-orders')
  .on(
    'postgres_changes',
    {
      event: '*',  // সব ইভেন্ট (INSERT, UPDATE, DELETE)
      schema: 'public',
      table: 'orders',
      filter: `restaurant_id=eq.${restaurant.id}`
    },
    (payload) => {
      console.log('New order or update:', payload);
      fetchRestaurantData();  // ড্যাশবোর্ড রিফ্রেশ
    }
  )
  .subscribe();
```

**কীভাবে কাজ করে:**
1. রেস্টুরেন্ট ওনার অর্ডার স্ট্যাটাস আপডেট করে (pending → confirmed)
2. Supabase ডাটাবেসে UPDATE হয়
3. Realtime সার্ভার সব সাবস্ক্রাইবারকে নোটিফাই করে
4. কাস্টমারের ব্রাউজারে তৎক্ষণাৎ আপডেট দেখা যায়

---

## অর্ডার ম্যানেজমেন্ট সিস্টেম

### ২০. অর্ডার প্লেসমেন্ট প্রসেস কীভাবে কাজ করে?
**উত্তর:**

**ধাপ ১: কার্টে আইটেম যুক্ত করা**
```typescript
// CartContext ব্যবহার করে
const { addToCart } = useCart();
addToCart(menuItem);
```

**ধাপ ২: অর্ডার তৈরি করা**
```typescript
// Step 2.1: orders টেবিলে INSERT
const { data: order } = await supabase
  .from('orders')
  .insert({
    customer_id: profile.id,
    restaurant_id: restaurantId,
    status: 'pending',
    subtotal: calculateSubtotal(),
    delivery_fee: restaurant.delivery_fee,
    total_amount: calculateTotal(),
    payment_method: 'cod',
    delivery_address: address,
    delivery_phone: phone
  })
  .select()
  .single();

// Step 2.2: order_items টেবিলে INSERT
const orderItems = cartItems.map(item => ({
  order_id: order.id,
  menu_item_id: item.id,
  quantity: item.quantity,
  unit_price: item.price,
  total_price: item.price * item.quantity
}));

await supabase
  .from('order_items')
  .insert(orderItems);
```

**ধাপ ৩: অর্ডার নম্বর জেনারেশন**
Database trigger অটোমেটিক্যালি order_number তৈরি করে:
```sql
CREATE FUNCTION generate_order_number() RETURNS TRIGGER AS $$
BEGIN
  NEW.order_number = 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || 
                     LPAD(EXTRACT(EPOCH FROM NOW())::TEXT, 10, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```
উদাহরণ: `ORD-20250127-1706345678`

### ২১. অর্ডার স্ট্যাটাস ফ্লো কেমন?
**উত্তর:**

```
pending (কাস্টমার অর্ডার করেছে)
   ↓
confirmed (রেস্টুরেন্ট অ্যাক্সেপ্ট করেছে)
   ↓
preparing (খাবার তৈরি হচ্ছে)
   ↓
ready (খাবার রেডি)
   ↓
out_for_delivery (ডেলিভারি ম্যান নিয়ে গেছে)
   ↓
delivered (ডেলিভার হয়ে গেছে)

অথবা যেকোনো সময়:
   ↓
cancelled (ক্যান্সেল করা হয়েছে)
```

**স্ট্যাটাস আপডেট করা:**
```typescript
const updateOrderStatus = async (orderId, newStatus) => {
  await supabase
    .from('orders')
    .update({ 
      status: newStatus,
      updated_at: new Date().toISOString()
    })
    .eq('id', orderId);
};
```

### ২২. অর্ডার ট্র্যাকিং কীভাবে কাজ করে?
**উত্তর:**

**OrderTracking.tsx পেজে:**
```typescript
// URL থেকে order_number পাওয়া
const orderNumber = new URLSearchParams(location.search).get('order');

// অর্ডার ডিটেইলস ফেচ করা
const { data: order } = await supabase
  .from('orders')
  .select(`
    *,
    restaurants(name, phone, address),
    order_items(*, menu_items(name, price))
  `)
  .eq('order_number', orderNumber)
  .single();

// স্ট্যাটাস অনুযায়ী প্রগ্রেস বার দেখানো
const statusSteps = [
  'pending', 'confirmed', 'preparing', 
  'ready', 'out_for_delivery', 'delivered'
];
const currentStep = statusSteps.indexOf(order.status);
```

---

## সিকিউরিটি এবং RLS

### ২৩. Row Level Security (RLS) কী এবং কেন ব্যবহার করা হয়?
**উত্তর:**

**RLS কী:**
Row Level Security হলো PostgreSQL এর একটি ফিচার যা টেবিলের প্রতিটি row এর জন্য access control প্রদান করে। এটা নিশ্চিত করে যে ইউজার শুধুমাত্র তার নিজের ডাটা দেখতে/এডিট করতে পারবে।

**কেন ব্যবহার করা হয়:**
- ডাটা সিকিউরিটি নিশ্চিত করতে
- একজন ইউজার অন্য ইউজারের ডাটা দেখতে/পরিবর্তন করতে না পারে
- ব্যাকএন্ড API ছাড়াই সরাসরি ডাটাবেস থেকে ডাটা ফেচ করা নিরাপদ করতে

### ২৪. RLS Policies এর উদাহরণ দিন
**উত্তর:**

**Example 1: নিজের প্রোফাইল দেখা**
```sql
CREATE POLICY "Users can view own profile" 
ON profiles FOR SELECT 
USING (auth.uid() = user_id);
```
- `auth.uid()` = বর্তমান লগইন ইউজারের ID
- শুধুমাত্র যদি `user_id` মিলে তাহলেই SELECT করতে পারবে

**Example 2: নিজের অর্ডার তৈরি করা**
```sql
CREATE POLICY "Customers can create orders" 
ON orders FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = customer_id AND user_id = auth.uid()
  )
);
```
- INSERT করার সময় চেক করবে `customer_id` বর্তমান ইউজারের কিনা

**Example 3: রেস্টুরেন্ট ওনার তার অর্ডার দেখতে পারবে**
```sql
CREATE POLICY "Restaurant owners can view their orders" 
ON orders FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM restaurants r 
    JOIN profiles p ON r.owner_id = p.id 
    WHERE r.id = restaurant_id AND p.user_id = auth.uid()
  )
);
```

**Example 4: সবাই অনুমোদিত রেস্টুরেন্ট দেখতে পারবে**
```sql
CREATE POLICY "Anyone can view approved restaurants" 
ON restaurants FOR SELECT 
USING (is_approved = true AND is_active = true);
```

### ২৫. Database Triggers কীভাবে কাজ করে?
**উত্তর:**

**Trigger 1: নতুন ইউজার রেজিস্ট্রেশন**
```sql
CREATE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (user_id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

**কীভাবে কাজ করে:**
1. কেউ সাইন আপ করলে `auth.users` টেবিলে INSERT হয়
2. `AFTER INSERT` ট্রিগার চলে
3. `handle_new_user()` ফাংশন `profiles` টেবিলে এন্ট্রি তৈরি করে
4. `SECURITY DEFINER` মানে এই ফাংশন RLS bypass করে চলবে

**Trigger 2: updated_at অটো-আপডেট**
```sql
CREATE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON profiles 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

যখনই `profiles` টেবিলে UPDATE হবে, `updated_at` ফিল্ড অটোমেটিক্যালি বর্তমান সময়ে সেট হবে।

---

## অতিরিক্ত টেকনিক্যাল প্রশ্ন

### ২৬. Routing কীভাবে কাজ করে?
**উত্তর:**

React Router DOM ব্যবহার করে:

```typescript
// App.tsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/restaurants" element={<Restaurants />} />
    <Route path="/restaurant/:id" element={<Restaurant />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/restaurant/dashboard" element={<RestaurantDashboard />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```

**Dynamic Route:**
```typescript
// URL: /restaurant/123abc
<Route path="/restaurant/:id" element={<Restaurant />} />

// Restaurant.tsx তে
const { id } = useParams();  // id = "123abc"
```

**Programmatic Navigation:**
```typescript
const navigate = useNavigate();
navigate('/orders');  // /orders পেজে যাবে
```

### ২৭. Error Handling কীভাবে করা হয়েছে?
**উত্তর:**

**Try-Catch Block:**
```typescript
try {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*');
  
  if (error) throw error;
  
  setRestaurants(data);
} catch (error) {
  console.error('Error:', error);
  toast({
    title: "Error",
    description: "Failed to load restaurants",
    variant: "destructive"
  });
}
```

**Toast Notifications:**
```typescript
import { useToast } from "@/hooks/use-toast";

const { toast } = useToast();

// Success message
toast({
  title: "Success!",
  description: "Order placed successfully"
});

// Error message
toast({
  title: "Error",
  description: "Something went wrong",
  variant: "destructive"
});
```

### ২৮. Image Upload কীভাবে কাজ করে?
**উত্তর:**

Supabase Storage ব্যবহার করে:

```typescript
// ফাইল আপলোড
const uploadImage = async (file: File) => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `restaurant-logos/${fileName}`;
  
  // Supabase Storage এ আপলোড
  const { error: uploadError } = await supabase.storage
    .from('images')
    .upload(filePath, file);
  
  if (uploadError) throw uploadError;
  
  // Public URL পাওয়া
  const { data } = supabase.storage
    .from('images')
    .getPublicUrl(filePath);
  
  return data.publicUrl;
};

// ব্যবহার
const logoUrl = await uploadImage(selectedFile);
await supabase
  .from('restaurants')
  .update({ logo_url: logoUrl })
  .eq('id', restaurantId);
```

### ২৯. Performance Optimization কী কী করা হয়েছে?
**উত্তর:**

1. **React Query Caching:**
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,  // 5 মিনিট ক্যাশ
      cacheTime: 10 * 60 * 1000,  // 10 মিনিট মেমোরিতে রাখবে
    }
  }
});
```

2. **Lazy Loading:**
```typescript
// শুধুমাত্র প্রয়োজনীয় ডাটা লোড করা
.limit(10)  // শুধু ১০টা রেকর্ড
.select('id, name, price')  // শুধু নির্দিষ্ট কলাম
```

3. **Debouncing (Search):**
```typescript
const [searchTerm, setSearchTerm] = useState('');

useEffect(() => {
  const timer = setTimeout(() => {
    // সার্চ করা
    fetchRestaurants(searchTerm);
  }, 500);  // 500ms পরে সার্চ করবে
  
  return () => clearTimeout(timer);
}, [searchTerm]);
```

4. **Memoization:**
```typescript
const totalPrice = useMemo(() => {
  return cartItems.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );
}, [cartItems]);
```

### ৩০. Deployment কীভাবে করা যাবে?
**উত্তর:**

**Build করা:**
```bash
npm run build
```
এটা `dist` ফোল্ডারে production-ready ফাইল তৈরি করবে।

**Deployment Options:**

1. **Vercel:**
```bash
npm install -g vercel
vercel
```

2. **Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

3. **GitHub Pages:**
```bash
npm run build
# dist ফোল্ডার GitHub Pages এ পুশ করা
```

**Environment Variables:**
`.env` ফাইলে:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## সারসংক্ষেপ

এই প্রজেক্টে ব্যবহৃত মূল কনসেপ্টগুলো:

✅ **Frontend:** React + TypeScript + Tailwind CSS  
✅ **Backend:** Supabase (PostgreSQL + Auth + Realtime)  
✅ **State Management:** Context API + React Query  
✅ **Security:** Row Level Security (RLS) Policies  
✅ **Real-time:** WebSocket-based order updates  
✅ **Database:** 8 টেবিল সহ সম্পূর্ণ relational database  
✅ **Authentication:** Email/Password with role-based access  
✅ **Features:** Restaurant management, Order tracking, Reviews, Real-time notifications

এই ডকুমেন্টে প্রায় সব ধরনের প্রশ্নের উত্তর দেওয়া আছে যা টিচার জিজ্ঞাসা করতে পারেন। 🎯
