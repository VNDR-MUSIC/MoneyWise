
export type KBArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
};

export type KBCategory = {
  slug: string;
  title: string;
  description: string;
  articles: KBArticle[];
};

export const knowledgebaseData: KBCategory[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    description: 'Learn the basics of setting up and using your MoneyWise account.',
    articles: [
      {
        slug: 'what-is-moneywise',
        title: 'What is MoneyWise?',
        excerpt: 'An overview of the platform and its core mission.',
        content: `
          <p>MoneyWise is a comprehensive financial literacy platform designed to empower communities through private virtual economies. Our mission is to make learning about money tangible, engaging, and safe.</p>
          <p>The platform is built on three core pillars:</p>
          <ul>
            <li><strong>Education:</strong> Through interactive learning modules and hands-on experience, we teach users the fundamentals of personal finance, from budgeting and saving to more advanced concepts like investing.</li>
            <li><strong>Engagement:</strong> By allowing partners (schools, parents, businesses) to create their own customizable reward systems, we drive engagement and motivate positive behavior. Users earn virtual currency (VSD) for completing tasks, achieving goals, and learning.</li>
            <li><strong>Empowerment:</strong> We provide a risk-free "sandbox" where users can make financial decisions, learn from their mistakes, and build confidence without any real-world financial consequences.</li>
          </ul>
          <p>Whether you're a school looking to gamify your curriculum, a parent wanting to modernize allowance, or a business aiming to boost employee training, MoneyWise provides the tools you need to succeed.</p>
        `,
      },
      {
        slug: 'understanding-vsd',
        title: 'Understanding VSD (Virtual School Dollars)',
        excerpt: 'What is VSD and how does it work?',
        content: `
          <p>VSD, or Virtual School Dollar, is the virtual currency that powers every private economy on the MoneyWise platform. It is the medium of exchange for all transactions, rewards, and learning incentives.</p>
          <h3>Key Properties of VSD:</h3>
          <ul>
            <li><strong>It's Not Real Money:</strong> VSD has no inherent cash value and cannot be traded on any external exchange. Its value is determined entirely by the rules and economy set up by the Partner (admin).</li>
            <li><strong>It's Safe and Controlled:</strong> All VSD transactions occur within a closed-loop system. This provides a safe environment for users, especially younger ones, to learn about money without risk.</li>
            <li><strong>It's a Tool for Learning:</strong> The primary purpose of VSD is to simulate a real-world economy. It helps teach concepts like earning, spending, saving, budgeting, and even supply and demand.</li>
            <li><strong>It's Redeemable (At the Partner's Discretion):</strong> A Partner can choose to allow users to "cash out" their VSD for real-world rewards, such as items from a school store, a real allowance, or gift cards. MoneyWise provides the tools for this (like Withdrawal Requests), but the Partner is responsible for fulfilling them.</li>
          </ul>
          <p>Think of VSD as a powerful educational tool. It makes the abstract concept of money tangible and helps users directly connect their actions (like completing a chore) to a financial reward.</p>
        `,
      },
    ],
  },
  {
    slug: 'for-admins',
    title: 'For Admins & Partners',
    description: 'Guides on managing your private economy, users, and content.',
    articles: [
      {
        slug: 'setting-up-your-economy',
        title: 'Setting Up Your Economy',
        excerpt: 'How to add users, create chores, and set rewards.',
        content: `
          <p>As a Partner (sub-admin), you are the central bank and government of your private economy. Your Admin Dashboard gives you all the tools you need to get started.</p>
          <h3>1. Add Your Users</h3>
          <p>Navigate to the "User Management" page. Here, you can manually add new users. You'll need to provide their name, email, a temporary password, and assign them a role (e.g., 'student', 'end-user').</p>
          <h3>2. Create Earning Opportunities</h3>
          <p>Users need a way to earn VSD. You can create these opportunities in two main ways:</p>
          <ul>
            <li><strong>Chores:</strong> Go to the "Chores" page to create tasks. These can be one-time tasks or recurring responsibilities. Assign a VSD reward for each chore.</li>
            <li><strong>Learning Modules:</strong> On the "Learning" page, you can create educational modules. Attach a VSD reward to incentivize completion.</li>
          </ul>
          <h3>3. Manage Approvals</h3>
          <p>When a user completes a chore or requests a withdrawal, it will appear in your dashboard for approval. You must approve chore completions for the VSD reward to be paid. Likewise, you must approve withdrawal requests to manage the "cashing out" process.</p>
          <h3>4. Monitor Your Economy</h3>
          <p>Use the "Analytics" dashboard to see key metrics like the total VSD in circulation, transaction volume, and user engagement. This data helps you understand the health of your economy and make adjustments as needed.</p>
        `,
      },
      {
        slug: 'managing-withdrawals',
        title: 'Managing Withdrawals',
        excerpt: 'How to handle user requests to "cash out" their VSD.',
        content: `
          <p>The withdrawal system allows you to bridge the virtual economy with real-world value, but it is a process managed entirely by you, the Partner.</p>
          <h3>How it Works</h3>
          <ol>
            <li><strong>User Submits Request:</strong> A user goes to their dashboard and submits a request to withdraw a specific amount of their VSD.</li>
            <li><strong>You Get Notified:</strong> This request appears in your Admin Dashboard under the "Withdrawals" tab.</li>
            <li><strong>You Review and Decide:</strong> You can see who made the request and for how much. You have two options:
              <ul>
                <li><strong>Approve:</strong> If you approve, the VSD amount is automatically deducted from the user's spending balance and a transaction is logged. <strong>Crucially, you are now responsible for providing the real-world value.</strong> This could be cash, a bank transfer, or a physical prize.</li>
                <li><strong>Reject:</strong> If you reject the request, the user's VSD balance is unaffected. The request is moved to the "Rejected" tab for your records.</li>
              </ul>
            </li>
          </ol>
          <p>This system gives you full control. You can set your own "exchange rate" (e.g., 100 VSD = $1) and define the rules for when and how users can make withdrawals.</p>
        `,
      },
    ],
  },
  {
    slug: 'for-users',
    title: 'For Users',
    description: 'How to earn, save, and spend your VSD.',
    articles: [
      {
        slug: 'how-to-earn-vsd',
        title: 'How to Earn VSD',
        excerpt: 'Learn the different ways you can add VSD to your wallet.',
        content: `
          <p>Earning VSD is the first step to participating in your community's economy. Here are the primary ways you can earn:</p>
          <ul>
            <li><strong>Completing Chores:</strong> Navigate to the "Chores" section in your dashboard. Here you will find a list of available tasks and their VSD rewards. After you complete a chore, mark it as complete to submit it for approval. Once your admin approves it, the VSD will be deposited into your spending account.</li>
            <li><strong>Completing Learning Modules:</strong> Go to the "Learning" page. Completing these educational modules not only teaches you about finance but also rewards you with VSD.</li>
            <li><strong>Receiving Transfers:</strong> Other users can send VSD directly to you. This is useful for things like getting your allowance or being paid back by a friend.</li>
            <li><strong>Receiving Deposits from Admins:</strong> Your admin (parent, teacher, etc.) can deposit VSD directly into your account as a reward or allowance.</li>
            <li><strong>Redeeming Codes:</strong> If you have a physical card or a digital code, you can use the "Redeem Code" page to scan it or type it in for an instant VSD deposit.</li>
          </ul>
        `,
      },
      {
        slug: 'spending-vs-saving',
        title: 'Spending vs. Saving',
        excerpt: 'Learn the difference between your accounts and how to move money.',
        content: `
          <p>Your total VSD balance is divided into different accounts to help you learn about money management.</p>
          <h3>Spending Account</h3>
          <p>This is your "everyday" account. Funds in your Spending balance are liquid and can be used for:</p>
          <ul>
            <li>Peer-to-peer (P2P) transfers to other users.</li>
            <li>Submitting withdrawal requests to "cash out" for real-world rewards (if your admin allows it).</li>
            <li>Making purchases at a virtual or physical store (if your community has one).</li>
          </ul>
          <p>Most of your earnings from chores and rewards will go directly into this account.</p>
          <h3>Savings Account</h3>
          <p>This is your "long-term" account. The main purpose of this account is to set money aside and watch it grow. On the main dashboard, you can use the "Move Funds" button to transfer VSD from your Spending account into your Savings account.</p>
          <p>Your admin may occasionally pay "interest" on the VSD in your savings account, helping your balance grow over time, just like a real savings account!</p>
        `,
      },
    ],
  },
];
