import { useState } from 'react';
import { Mail, Inbox, Star, Archive, Trash2, Tag, Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Email {
  id: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  category: 'inbox' | 'important' | 'work' | 'personal' | 'promotions' | 'social' | 'archived' | 'trash';
  priority: 'high' | 'medium' | 'low';
  read: boolean;
}

const sampleEmails: Email[] = [
  {
    id: '1',
    from: 'boss@company.com',
    subject: 'Quarterly Review Meeting',
    preview: 'Please prepare your Q4 performance metrics for our meeting tomorrow...',
    timestamp: '2 hours ago',
    category: 'inbox',
    priority: 'high',
    read: false
  },
  {
    id: '2',
    from: 'newsletter@techcrunch.com',
    subject: 'Latest Tech News: AI Breakthroughs',
    preview: 'This week in technology: Major AI developments and startup funding...',
    timestamp: '4 hours ago',
    category: 'inbox',
    priority: 'low',
    read: false
  },
  {
    id: '3',
    from: 'friend@email.com',
    subject: 'Dinner plans this weekend?',
    preview: 'Hey! Want to grab dinner on Saturday? I found this great new restaurant...',
    timestamp: '1 day ago',
    category: 'inbox',
    priority: 'medium',
    read: true
  },
  {
    id: '4',
    from: 'alerts@bank.com',
    subject: 'Your monthly statement is ready',
    preview: 'Your bank statement for October 2025 is now available to view...',
    timestamp: '1 day ago',
    category: 'inbox',
    priority: 'medium',
    read: false
  },
  {
    id: '5',
    from: 'notifications@linkedin.com',
    subject: 'You have 5 new connection requests',
    preview: 'Sarah Johnson and 4 others want to connect with you on LinkedIn...',
    timestamp: '2 days ago',
    category: 'inbox',
    priority: 'low',
    read: false
  },
  {
    id: '6',
    from: 'deals@amazon.com',
    subject: 'Limited Time Offer: 40% Off Electronics',
    preview: 'Exclusive deals on laptops, tablets, and more. Shop now before it ends...',
    timestamp: '3 days ago',
    category: 'inbox',
    priority: 'low',
    read: true
  }
];

function App() {
  const [emails, setEmails] = useState<Email[]>(sampleEmails);
  const [sorting, setSorting] = useState(false);
  const [sortComplete, setSortComplete] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categorizeEmail = (email: Email): Email['category'] => {
    const subject = email.subject.toLowerCase();
    const from = email.from.toLowerCase();
    
    if (email.priority === 'high' || subject.includes('urgent') || subject.includes('important')) {
      return 'important';
    }
    
    if (from.includes('company.com') || subject.includes('meeting') || subject.includes('project')) {
      return 'work';
    }
    
    if (from.includes('friend') || subject.includes('dinner') || subject.includes('weekend')) {
      return 'personal';
    }
    
    if (from.includes('deals') || from.includes('promotion') || subject.includes('offer') || subject.includes('sale')) {
      return 'promotions';
    }
    
    if (from.includes('linkedin') || from.includes('facebook') || from.includes('twitter') || subject.includes('connection')) {
      return 'social';
    }
    
    return 'inbox';
  };

  const sortEmails = async () => {
    setSorting(true);
    setSortComplete(false);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const sortedEmails = emails.map(email => ({
      ...email,
      category: categorizeEmail(email)
    }));
    
    setEmails(sortedEmails);
    setSorting(false);
    setSortComplete(true);
    
    setTimeout(() => setSortComplete(false), 3000);
  };

  const moveToCategory = (emailId: string, category: Email['category']) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, category } : email
    ));
  };

  const markAsRead = (emailId: string) => {
    setEmails(emails.map(email => 
      email.id === emailId ? { ...email, read: true } : email
    ));
  };

  const filteredEmails = selectedCategory === 'all' 
    ? emails 
    : emails.filter(email => email.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'inbox': return <Inbox className="w-4 h-4" />;
      case 'important': return <Star className="w-4 h-4" />;
      case 'work': return <Mail className="w-4 h-4" />;
      case 'personal': return <Send className="w-4 h-4" />;
      case 'promotions': return <Tag className="w-4 h-4" />;
      case 'social': return <Mail className="w-4 h-4" />;
      case 'archived': return <Archive className="w-4 h-4" />;
      case 'trash': return <Trash2 className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'important': return 'bg-red-100 text-red-800 border-red-300';
      case 'work': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'personal': return 'bg-green-100 text-green-800 border-green-300';
      case 'promotions': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'social': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'trash': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const categoryStats = {
    all: emails.length,
    inbox: emails.filter(e => e.category === 'inbox').length,
    important: emails.filter(e => e.category === 'important').length,
    work: emails.filter(e => e.category === 'work').length,
    personal: emails.filter(e => e.category === 'personal').length,
    promotions: emails.filter(e => e.category === 'promotions').length,
    social: emails.filter(e => e.category === 'social').length,
    archived: emails.filter(e => e.category === 'archived').length,
    trash: emails.filter(e => e.category === 'trash').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">Email Sorting Agent</h1>
                <p className="text-gray-600 mt-1">Intelligent email categorization powered by AI</p>
              </div>
            </div>
            <Button 
              onClick={sortEmails} 
              disabled={sorting}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
              {sorting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sorting...
                </>
              ) : (
                <>
                  <Tag className="w-4 h-4 mr-2" />
                  Sort Emails
                </>
              )}
            </Button>
          </div>

          {sortComplete && (
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Emails successfully sorted into categories!
              </AlertDescription>
            </Alert>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
                <CardDescription>Filter by category</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant={selectedCategory === 'all' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('all')}
                >
                  <Inbox className="w-4 h-4 mr-2" />
                  All Emails
                  <Badge variant="secondary" className="ml-auto">{categoryStats.all}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'inbox' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('inbox')}
                >
                  <Inbox className="w-4 h-4 mr-2" />
                  Inbox
                  <Badge variant="secondary" className="ml-auto">{categoryStats.inbox}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'important' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('important')}
                >
                  <Star className="w-4 h-4 mr-2" />
                  Important
                  <Badge variant="secondary" className="ml-auto">{categoryStats.important}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'work' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('work')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Work
                  <Badge variant="secondary" className="ml-auto">{categoryStats.work}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'personal' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('personal')}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Personal
                  <Badge variant="secondary" className="ml-auto">{categoryStats.personal}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'promotions' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('promotions')}
                >
                  <Tag className="w-4 h-4 mr-2" />
                  Promotions
                  <Badge variant="secondary" className="ml-auto">{categoryStats.promotions}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'social' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('social')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Social
                  <Badge variant="secondary" className="ml-auto">{categoryStats.social}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'archived' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('archived')}
                >
                  <Archive className="w-4 h-4 mr-2" />
                  Archived
                  <Badge variant="secondary" className="ml-auto">{categoryStats.archived}</Badge>
                </Button>
                <Button
                  variant={selectedCategory === 'trash' ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory('trash')}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Trash
                  <Badge variant="secondary" className="ml-auto">{categoryStats.trash}</Badge>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>
                  {selectedCategory === 'all' ? 'All Emails' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
                </CardTitle>
                <CardDescription>
                  {filteredEmails.length} email{filteredEmails.length !== 1 ? 's' : ''}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredEmails.length === 0 ? (
                  <div className="text-center py-12">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No emails in this category</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEmails.map(email => (
                      <Card 
                        key={email.id} 
                        className={`transition-all hover:shadow-md ${!email.read ? 'bg-blue-50 border-blue-200' : ''}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className={`w-1 h-16 rounded ${getPriorityColor(email.priority)}`} />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className={`font-semibold text-gray-900 truncate ${!email.read ? 'font-bold' : ''}`}>
                                      {email.subject}
                                    </h3>
                                    {!email.read && (
                                      <Badge variant="secondary" className="bg-blue-500 text-white text-xs">New</Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600 mb-1">{email.from}</p>
                                  <p className="text-sm text-gray-500 line-clamp-2">{email.preview}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                  <span className="text-xs text-gray-500 whitespace-nowrap">{email.timestamp}</span>
                                  <Badge className={`${getCategoryColor(email.category)} text-xs`}>
                                    <span className="mr-1">{getCategoryIcon(email.category)}</span>
                                    {email.category}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex gap-2 mt-3">
                                {!email.read && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => markAsRead(email.id)}
                                  >
                                    Mark as read
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => moveToCategory(email.id, 'important')}
                                  disabled={email.category === 'important'}
                                >
                                  <Star className="w-3 h-3 mr-1" />
                                  Important
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => moveToCategory(email.id, 'archived')}
                                  disabled={email.category === 'archived'}
                                >
                                  <Archive className="w-3 h-3 mr-1" />
                                  Archive
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => moveToCategory(email.id, 'trash')}
                                  disabled={email.category === 'trash'}
                                >
                                  <Trash2 className="w-3 h-3 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
