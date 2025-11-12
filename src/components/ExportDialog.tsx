import { useState } from 'react';
import { Download, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';
import { toast } from 'sonner@2.0.3';
import { getCustomers, getTests, getRecommendations } from '../lib/storage';

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ExportDialog({ open, onClose }: ExportDialogProps) {
  const [exportType, setExportType] = useState<'all' | 'dateRange'>('all');
  const [format, setFormat] = useState<'csv' | 'excel'>('csv');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'download' | 'email'>('download');

  const handleExport = () => {
    const customers = getCustomers();
    const tests = getTests();
    const recommendations = getRecommendations();

    let filteredCustomers = customers;
    
    if (exportType === 'dateRange' && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filteredCustomers = customers.filter(c => {
        const createdDate = new Date(c.createdAt);
        return createdDate >= start && createdDate <= end;
      });
    }

    // Generate CSV
    const headers = ['ชื่อ', 'อายุ', 'เพศ', 'ท่านอน', 'ปัญหา', 'งบประมาณ', 'วันที่สร้าง'];
    const rows = filteredCustomers.map(c => [
      c.name,
      c.age,
      c.gender === 'male' ? 'ชาย' : c.gender === 'female' ? 'หญิง' : 'อื่นๆ',
      c.sleepPosition,
      c.sleepProblems.join('; '),
      c.budget,
      new Date(c.createdAt).toLocaleDateString('th-TH'),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
    ].join('\n');

    if (deliveryMethod === 'download') {
      // Download CSV
      const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `sleep-expert-data-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success(`ส่งออก ${filteredCustomers.length} รายการเรียบร้อย`);
    } else {
      toast.success(`ส่งข้อมูล ${filteredCustomers.length} รายการเข้าอีเมลเรียบร้อย (Demo Mode)`);
    }

    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>ส่งออกข้อมูลลูกค้า</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <Label>ช่วงข้อมูล</Label>
            <RadioGroup value={exportType} onValueChange={(value) => setExportType(value as any)}>
              <div className="flex items-center space-x-2 mt-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all" className="cursor-pointer">ส่งออกทั้งหมด</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dateRange" id="dateRange" />
                <Label htmlFor="dateRange" className="cursor-pointer">ส่งออกตามช่วงวันที่</Label>
              </div>
            </RadioGroup>
          </div>

          {exportType === 'dateRange' && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="startDate">วันที่เริ่มต้น</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="endDate">วันที่สิ้นสุด</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <Label>รูปแบบไฟล์</Label>
            <RadioGroup value={format} onValueChange={(value) => setFormat(value as any)}>
              <div className="flex items-center space-x-2 mt-2">
                <RadioGroupItem value="csv" id="csv" />
                <Label htmlFor="csv" className="cursor-pointer">CSV</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="excel" id="excel" />
                <Label htmlFor="excel" className="cursor-pointer">Excel (XLSX)</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label>วิธีการส่ง</Label>
            <RadioGroup value={deliveryMethod} onValueChange={(value) => setDeliveryMethod(value as any)}>
              <div className="flex items-center space-x-2 mt-2">
                <RadioGroupItem value="download" id="download" />
                <Label htmlFor="download" className="cursor-pointer">ดาวน์โหลดลงเครื่อง</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="email" id="email" />
                <Label htmlFor="email" className="cursor-pointer">ส่งเข้าอีเมล</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            ยกเลิก
          </Button>
          <Button
            onClick={handleExport}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Download className="mr-2 h-4 w-4" />
            ส่งออกข้อมูล
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
