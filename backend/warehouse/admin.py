from django.contrib import admin
from .models import Unit, Category, SubCategory, Goods, StorageRecord

@admin.register(Unit)
class UnitAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')

@admin.register(SubCategory)
class SubCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'created_at')
    list_filter = ('category',)

@admin.register(Goods)
class GoodsAdmin(admin.ModelAdmin):
    list_display = ('name', 'subcategory', 'stock_quantity', 'unit', 'warning_threshold')
    list_filter = ('subcategory__category', 'subcategory')
    search_fields = ('name',)

@admin.register(StorageRecord)
class StorageRecordAdmin(admin.ModelAdmin):
    list_display = ('goods', 'quantity', 'batch_number', 'storage_date')
    list_filter = ('storage_date', 'goods')
    search_fields = ('batch_number', 'goods__name')
