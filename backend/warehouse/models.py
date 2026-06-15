from django.db import models
from django.utils import timezone

class Unit(models.Model):
    name = models.CharField(max_length=50, verbose_name="单位名称")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Category(models.Model):
    name = models.CharField(max_length=100, verbose_name="品类名称")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class SubCategory(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='subcategories', verbose_name="所属品类")
    name = models.CharField(max_length=100, verbose_name="品种名称")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.category.name} - {self.name}"

class Goods(models.Model):
    name = models.CharField(max_length=200, verbose_name="货物名称")
    subcategory = models.ForeignKey(SubCategory, on_delete=models.SET_NULL, null=True, verbose_name="品种")
    unit = models.ForeignKey(Unit, on_delete=models.PROTECT, verbose_name="计量单位")
    stock_quantity = models.DecimalField(max_digits=12, decimal_places=2, default=0, verbose_name="当前库存")
    warning_threshold = models.DecimalField(max_digits=12, decimal_places=2, default=10, verbose_name="预警阈值")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class StorageRecord(models.Model):
    goods = models.ForeignKey(Goods, on_delete=models.CASCADE, verbose_name="货物")
    quantity = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="入库数量")
    batch_number = models.CharField(max_length=100, verbose_name="批次号")
    storage_date = models.DateTimeField(default=timezone.now, verbose_name="入库时间")
    remark = models.TextField(blank=True, null=True, verbose_name="备注")

    def save(self, *args, **kwargs):
        # Update goods stock quantity on save
        if not self.pk:
            self.goods.stock_quantity += self.quantity
            self.goods.save()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.goods.name} - {self.quantity} ({self.batch_number})"
