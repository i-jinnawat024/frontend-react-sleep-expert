import { useState, useEffect } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Employee } from "../types";
import { toast } from "sonner@2.0.3";

interface EmployeeProfileProps {
  employee: Employee;
  onBack: () => void;
  onSave: (employee: Employee) => void;
}

export function EmployeeProfile({
  employee,
  onBack,
  onSave,
}: EmployeeProfileProps) {
  const [formData, setFormData] = useState<Employee>(employee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    toast.success("บันทึกข้อมูลนามบัตรเรียบร้อย");
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-3xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            กลับ
          </Button>
          <h1>โปรไฟล์ของฉัน (นามบัตร)</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 md:p-6">
        <Card className="p-6 md:p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">ชื่อ (ภาษาไทย)</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="nameEn">
                    ชื่อ (ภาษาอังกฤษ)
                  </Label>
                  <Input
                    id="nameEn"
                    value={formData.nameEn}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nameEn: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="position">ตำแหน่ง</Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      position: e.target.value,
                    })
                  }
                  placeholder="เช่น Sleep Expert"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  placeholder="เช่น 08x-xxx-xxxx"
                  required
                />
              </div>

              <div>
                <Label htmlFor="lineId">Line ID</Label>
                <Input
                  id="lineId"
                  value={formData.lineId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lineId: e.target.value,
                    })
                  }
                  placeholder="เช่น @baimaon_sleep"
                  required
                />
              </div>

              <div>
                <Label htmlFor="branch">สาขา/สถานที่</Label>
                <Input
                  id="branch"
                  value={formData.branch}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      branch: e.target.value,
                    })
                  }
                  placeholder=""
                  required
                />
              </div>
            </div>

            {/* Preview */}
            <div className="pt-6 border-t">
              <h3 className="mb-4">ตัวอย่างนามบัตร</h3>
              <Card className="p-6 bg-primary text-primary-foreground">
                <div className="space-y-2">
                  <h3>
                    {formData.name} ({formData.nameEn})
                  </h3>
                  <p className="opacity-90">
                    {formData.position} | {formData.branch}
                  </p>
                  <div className="pt-4 space-y-1">
                    <p>📞 โทร: {formData.phone}</p>
                    <p>💬 Line: {formData.lineId}</p>
                  </div>
                </div>
              </Card>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#4CAF50] hover:bg-[#45a049] text-white py-6"
              size="lg"
            >
              <Save className="mr-2 h-5 w-5" />
              บันทึกข้อมูล
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}